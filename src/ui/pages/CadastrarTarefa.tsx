import {
  Box,
  Button,
  Container,
  Grid,
  Group,
  NumberInput,
  Paper,
  Stack,
  Text,
  TextInput,
  Textarea,
  Title,
} from "@mantine/core";
import { schemaResolver, useForm } from "@mantine/form";
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

import { BreadCrumbs } from "@/ui/components/BreadCrumbs";
import { DateInput } from "@/ui/components/form/DateInput";
import { InfiniteSelect } from "@/ui/components/InfiniteSelect";
import { useAuth } from "@/ui/context/useAuth";
import { useProjeto } from "@/ui/hooks/useProjeto";
import { useTarefa } from "@/ui/hooks/useTarefa";
import { useTrilhaDaSessao } from "@/ui/hooks/useTrilhaDaSessao";
import { TarefaFormPresenter } from "@/ui/presenters/TarefaFormPresenter";
import { toInfiniteScroll } from "@/ui/utils/toInfiniteScroll";

import { tarefa as tarefaSchema } from "../schemas/tarefa";

export const CadastrarTarefa = () => {
  const trilha = useTrilhaDaSessao("projeto");
  const { id } = useParams();
  const { user } = useAuth();

  const [searchStatus, setSearchStatus] = useState("");
  const [searchUsuarios, setSearchUsuarios] = useState("");
  const [searchEtapas, setSearchEtapas] = useState("");

  // A tarefa é gravada no projeto da sessão; as etapas seguem a metodologia
  // dele
  const { projeto } = useProjeto({
    id: user?.projetoId != null ? String(user.projetoId) : undefined,
    projeto: { enabled: user?.projetoId != null },
  });
  const metodologiaId = projeto.data?.items[0]?.metodologiaId;

  const {
    tarefa,
    statusListInfinite,
    usuariosInfinite,
    etapasInfinite,
    createTarefaMutation,
    updateTarefaMutation,
  } = useTarefa({
    id,
    tarefa: { enabled: !!id },
    statusListInfinite: {
      enabled: true,
      consulta: { filtros: { descricao: searchStatus || undefined } },
    },
    usuariosInfinite: {
      enabled: true,
      consulta: { filtros: { nome: searchUsuarios || undefined } },
    },
    etapasInfinite: {
      enabled: metodologiaId !== undefined,
      consulta: {
        filtros: {
          descricao: searchEtapas || undefined,
          metodologiaId,
        },
      },
    },
  });

  const { form: initialValues, selectOptions } = TarefaFormPresenter({
    tarefa: tarefa.data?.items[0],
    status: statusListInfinite.data,
    usuarios: usuariosInfinite.data,
    etapas: etapasInfinite.data,
  });

  const form = useForm({
    initialValues,
    validate: schemaResolver(tarefaSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && tarefa.data?.items[0]) {
      form.setValues(initialValues);
    }

    return () => {
      form.reset();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tarefa.data, id]);

  const submit = useCallback(
    async (formData: typeof initialValues) => {
      const dados = tarefaSchema.parse(formData);

      if (id) {
        await updateTarefaMutation.mutateAsync({ id, form: dados });
        return;
      }

      await createTarefaMutation.mutateAsync(dados);
    },
    [id, createTarefaMutation, updateTarefaMutation]
  );

  const statusInfiniteScroll = toInfiniteScroll(statusListInfinite);
  const usuariosInfiniteScroll = toInfiniteScroll(usuariosInfinite);
  const etapasInfiniteScroll = toInfiniteScroll(etapasInfinite);
  const navigate = useNavigate();

  const links = [
    ...trilha,
    { url: "/inicio", label: "Página Inicial" },
    {
      url: id ? `/tarefas/${id}/editar` : "/tarefas/nova",
      label: id ? "Editar" : "Cadastrar",
    },
  ];

  return (
    <Container fluid>
      <Group wrap="wrap" mb="lg">
        <Box>
          <BreadCrumbs links={links} />
          <Title order={3}>{id ? "Editar" : "Cadastrar"} Tarefa</Title>
          <Text c="dimmed">{id ? "Editar" : "Cadastrar nova"} tarefa</Text>
        </Box>
      </Group>
      <Paper p="xl" mt="lg">
        <form
          onSubmit={form.onSubmit(async (formData) => {
            await submit(formData);
            navigate("/inicio");
          })}
        >
          <Stack gap="md">
            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  required
                  label="Título"
                  placeholder="Ex: Implementar login"
                  {...form.getInputProps("titulo")}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <InfiniteSelect
                  required
                  label="Status"
                  placeholder="(Selecione)"
                  data={selectOptions.status}
                  onSearchChange={setSearchStatus}
                  infiniteScroll={statusInfiniteScroll}
                  {...form.getInputProps("statusId")}
                />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={{ base: 12, sm: 4 }}>
                <InfiniteSelect
                  required
                  label="Responsável"
                  placeholder="(Selecione)"
                  data={selectOptions.usuarios}
                  onSearchChange={setSearchUsuarios}
                  infiniteScroll={usuariosInfiniteScroll}
                  {...form.getInputProps("usuarioId")}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 4 }}>
                <InfiniteSelect
                  label="Etapa"
                  placeholder="(Selecione)"
                  data={selectOptions.etapas}
                  onSearchChange={setSearchEtapas}
                  infiniteScroll={etapasInfiniteScroll}
                  {...form.getInputProps("etapaId")}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 4 }}>
                <TextInput
                  label="Prioridade"
                  placeholder="Ex: Alta"
                  maxLength={50}
                  {...form.getInputProps("prioridade")}
                />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={12}>
                <Textarea
                  label="Descrição"
                  placeholder="Descreva a tarefa..."
                  rows={4}
                  {...form.getInputProps("descricao")}
                />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={{ base: 12, sm: 4 }}>
                <DateInput
                  label="Data de Início"
                  {...form.getInputProps("dataInicio")}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 4 }}>
                <DateInput
                  label="Data de Fim"
                  {...form.getInputProps("dataFim")}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 4 }}>
                <NumberInput
                  label="Horas gastas"
                  description="Em horas: 1,5 = 1h30 · 0,25 = 15min"
                  placeholder="Ex: 1,5"
                  allowNegative={false}
                  decimalScale={2}
                  decimalSeparator=","
                  step={0.25}
                  {...form.getInputProps("horasGastas")}
                />
              </Grid.Col>
            </Grid>

            <Group justify="flex-end" mt="xl">
              <Button
                variant="light"
                onClick={form.reset}
                disabled={form.submitting}
              >
                Apagar Tudo
              </Button>

              {!id && (
                <Button
                  variant="outline"
                  loading={form.submitting}
                  onClick={() =>
                    form.onSubmit(async (formData) => {
                      await submit(formData);
                      form.reset();
                    })()
                  }
                >
                  Salvar e Continuar
                </Button>
              )}

              <Button type="submit" loading={form.submitting}>
                {id ? "Atualizar" : "Salvar e Sair"}
              </Button>
            </Group>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};
