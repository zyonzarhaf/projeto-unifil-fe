import {
  Box,
  Button,
  Container,
  Grid,
  Group,
  Input,
  Loader,
  NumberInput,
  Paper,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { schemaResolver, useForm } from "@mantine/form";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

import { BreadCrumbs } from "@/ui/components/BreadCrumbs";
import { EtapaOrdenacao } from "@/ui/components/EtapaOrdenacao";
import { InfiniteSelect } from "@/ui/components/InfiniteSelect";
import { useEtapa } from "@/ui/hooks/useEtapa";
import { useTrilhaDaSessao } from "@/ui/hooks/useTrilhaDaSessao";
import { EtapaFormPresenter } from "@/ui/presenters/EtapaFormPresenter";
import { EtapaOrdenacaoPresenter } from "@/ui/presenters/EtapaOrdenacaoPresenter";
import { toInfiniteScroll } from "@/ui/utils/toInfiniteScroll";

import { etapa as etapaSchema } from "../schemas/etapa";

type DadosDaEtapa = ReturnType<typeof etapaSchema.parse>;

// Etapa preenchida e guardada só na tela; vai para a API no "Salvar e Sair"
type Rascunho = { chave: string; dados: DadosDaEtapa };

type OrdemEscolhida = {
  // A ordem vale para a metodologia em que foi montada
  metodologiaId: string;
  chaves: string[];
};

const mover = <T,>(lista: T[], de: number, para: number) => {
  const nova = [...lista];
  const [item] = nova.splice(de, 1);
  nova.splice(para, 0, item!);

  return nova;
};

const formularioVazio = { descricao: "", duracao: "" as const };

export const CadastrarEtapa = () => {
  const trilha = useTrilhaDaSessao("organizacao");
  const { id } = useParams();
  const navigate = useNavigate();

  const [searchMetodologias, setSearchMetodologias] = useState("");
  const [rascunhos, setRascunhos] = useState<Rascunho[]>([]);
  const [ordemEscolhida, setOrdemEscolhida] = useState<OrdemEscolhida>();

  const {
    etapa,
    metodologiasInfinite,
    updateEtapaMutation,
    createEtapasMutation,
  } = useEtapa({
    id,
    etapa: { enabled: !!id },
    metodologiasInfinite: {
      enabled: true,
      consulta: { filtros: { descricao: searchMetodologias || undefined } },
    },
  });

  const { form: initialValues, selectOptions } = EtapaFormPresenter({
    etapa: etapa.data?.items[0],
    metodologias: metodologiasInfinite.data,
  });

  const form = useForm({
    initialValues,
    validate: schemaResolver(etapaSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && etapa.data?.items[0]) {
      form.setValues(initialValues);
    }

    return () => {
      form.reset();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [etapa.data, id]);

  // Rascunhos só existem na tela: fechar a aba os perde
  useEffect(() => {
    if (rascunhos.length === 0) return;

    const avisar = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", avisar);

    return () => window.removeEventListener("beforeunload", avisar);
  }, [rascunhos.length]);

  // A ordem sai da lista de etapas da metodologia selecionada
  const metodologiaId = form.values.metodologiaId;
  const { etapas: etapasDaMetodologia, reorderEtapasMutation } = useEtapa({
    etapas: {
      enabled: !!metodologiaId,
      consulta: {
        itensPorPagina: 1000,
        filtros: { metodologiaId: Number(metodologiaId) },
      },
    },
  });

  // Enquanto troca de metodologia, a query ainda mostra a lista anterior
  const etapasCarregadas =
    metodologiaId && !etapasDaMetodologia.isPlaceholderData
      ? etapasDaMetodologia.data?.items
      : undefined;

  const ordenacao = EtapaOrdenacaoPresenter({
    etapaId: id ? Number(id) : null,
    descricaoAtual: form.values.descricao,
    etapas: etapasCarregadas ?? [],
    rascunhos: rascunhos.map(({ chave, dados }) => ({
      chave,
      descricao: dados.descricao,
      duracao: dados.duracao,
    })),
    ordem:
      ordemEscolhida?.metodologiaId === metodologiaId
        ? ordemEscolhida.chaves
        : undefined,
  });

  const moverEtapa = (de: number, para: number) =>
    setOrdemEscolhida({
      metodologiaId,
      chaves: mover(ordenacao.ordem, de, para),
    });

  const removerRascunho = (chave: string) =>
    setRascunhos((atuais) => atuais.filter((r) => r.chave !== chave));

  const limparFormulario = () => {
    // Os rascunhos dependem da metodologia: ela fica
    if (rascunhos.length > 0) {
      form.setValues(formularioVazio);
      form.clearErrors();
      return;
    }

    form.reset();
  };

  // A etapa do formulário vira rascunho no lugar em que estava; a próxima
  // entra no fim. O handler nasce no clique, onde a chave é gerada
  const adicionarAoRascunho = () =>
    form.onSubmit((formData) => {
      // Única na tela: os rascunhos não saem dela
      const chave = `rascunho-${Date.now()}-${rascunhos.length}`;

      setRascunhos((atuais) => [
        ...atuais,
        { chave, dados: etapaSchema.parse(formData) },
      ]);
      setOrdemEscolhida({
        metodologiaId,
        chaves: [
          ...ordenacao.ordem.map((c) =>
            c === ordenacao.chaveDaAtual ? chave : c
          ),
          ordenacao.chaveDaAtual,
        ],
      });
      form.setValues(formularioVazio);
      form.clearErrors();
    })();

  // Grava rascunhos e a etapa do formulário (se veio) nas posições da lista,
  // depois as gravadas que mudaram de lugar. Falha mantém tudo na tela; a
  // mensagem sai pela notificação
  const salvar = async (atual: DadosDaEtapa | null) => {
    const itens = ordenacao.itens.filter(
      (item) => item.tipo !== "atual" || atual
    );
    const dadosDoRascunho = new Map(rascunhos.map((r) => [r.chave, r.dados]));

    try {
      if (id) {
        await updateEtapaMutation.mutateAsync({
          id,
          form: {
            ...atual!,
            ordem: itens.findIndex((item) => item.tipo === "atual") + 1,
          },
        });
      } else {
        const novas = itens.flatMap((item, i) => {
          const dados =
            item.tipo === "atual" ? atual : dadosDoRascunho.get(item.chave);

          return item.tipo !== "gravada" && dados
            ? [{ chave: item.chave, dados: { ...dados, ordem: i + 1 } }]
            : [];
        });

        await createEtapasMutation.mutateAsync({
          etapas: novas,
          aoCriar: (chave) =>
            chave === ordenacao.chaveDaAtual
              ? form.setValues(formularioVazio)
              : removerRascunho(chave),
        });
      }

      const reordenadas = itens.flatMap((item, i) =>
        item.tipo === "gravada" && item.ordemGravada !== i + 1
          ? [{ id: item.etapaId, ordem: i + 1 }]
          : []
      );

      if (reordenadas.length > 0) {
        await reorderEtapasMutation.mutateAsync(reordenadas);
      }
    } catch {
      return;
    }

    setRascunhos([]);
    navigate("/etapas");
  };

  // Com rascunhos, o formulário em branco não impede o save
  const formularioPreenchido =
    form.values.descricao.trim() !== "" || form.values.duracao !== "";

  const salvarESair = () => {
    if (id || formularioPreenchido || rascunhos.length === 0) {
      form.onSubmit((formData) => salvar(etapaSchema.parse(formData)))();
      return;
    }

    void salvar(null);
  };

  const carregandoOrdem = !!metodologiaId && !etapasCarregadas;
  const salvando =
    updateEtapaMutation.isPending ||
    createEtapasMutation.isPending ||
    reorderEtapasMutation.isPending;

  const metodologiasInfiniteScroll = toInfiniteScroll(metodologiasInfinite);

  const links = [
    ...trilha,
    { url: "/etapas", label: "Etapas" },
    {
      url: id ? `/etapas/${id}/editar` : "/etapas/nova",
      label: id ? "Editar" : "Cadastrar",
    },
  ];

  return (
    <Container fluid>
      <Group wrap="wrap" mb="lg">
        <Box>
          <BreadCrumbs links={links} />
          <Title order={3}>{id ? "Editar" : "Cadastrar"} Etapa</Title>
          <Text c="dimmed">
            {id
              ? "Editar etapa"
              : "Cadastre uma ou mais etapas e organize a ordem antes de salvar"}
          </Text>
        </Box>
      </Group>
      <Paper p="xl" mt="lg">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            salvarESair();
          }}
        >
          <Stack gap="md">
            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  required={rascunhos.length === 0}
                  label="Descrição"
                  placeholder="Ex: Sprint Planning"
                  {...form.getInputProps("descricao")}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <InfiniteSelect
                  required
                  label="Metodologia"
                  placeholder="(Selecione)"
                  data={selectOptions.metodologias}
                  onSearchChange={setSearchMetodologias}
                  infiniteScroll={metodologiasInfiniteScroll}
                  disabled={rascunhos.length > 0}
                  {...(rascunhos.length > 0 && {
                    description:
                      "Salve ou remova os rascunhos para trocar de metodologia",
                  })}
                  {...form.getInputProps("metodologiaId")}
                />
              </Grid.Col>
            </Grid>
            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <NumberInput
                  label="Duração (dias)"
                  placeholder="Ex: 14"
                  allowNegative={false}
                  {...form.getInputProps("duracao")}
                />
              </Grid.Col>
            </Grid>

            {metodologiaId && (
              <Input.Wrapper
                label="Ordem na metodologia"
                description={
                  rascunhos.length > 0
                    ? `Use as setas para posicionar as etapas. ${rascunhos.length} rascunho(s) serão gravados ao salvar`
                    : "Use as setas para posicionar a etapa entre as demais"
                }
              >
                <Box mt="xs">
                  {carregandoOrdem ? (
                    <Loader size="sm" />
                  ) : (
                    <EtapaOrdenacao
                      itens={ordenacao.itens}
                      onMove={moverEtapa}
                      onRemover={removerRascunho}
                    />
                  )}
                </Box>
              </Input.Wrapper>
            )}

            <Group justify="flex-end" mt="xl">
              <Button
                variant="light"
                onClick={limparFormulario}
                disabled={salvando}
              >
                Limpar Formulário
              </Button>

              {!id && (
                <Button
                  variant="outline"
                  disabled={carregandoOrdem || salvando}
                  onClick={() => adicionarAoRascunho()}
                >
                  Adicionar ao Rascunho
                </Button>
              )}

              <Button
                type="submit"
                loading={salvando}
                disabled={carregandoOrdem}
              >
                {id ? "Atualizar" : "Salvar e Sair"}
              </Button>
            </Group>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};
