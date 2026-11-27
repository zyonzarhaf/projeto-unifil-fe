import {
  Box,
  Button,
  Container,
  Grid,
  Group,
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
import { useProjeto } from "@/ui/hooks/useProjeto";
import { useTrilhaDaSessao } from "@/ui/hooks/useTrilhaDaSessao";
import { ProjetoFormPresenter } from "@/ui/presenters/ProjetoFormPresenter";
import { toInfiniteScroll } from "@/ui/utils/toInfiniteScroll";

import { projeto as projetoSchema } from "../schemas/projeto";

export const CadastrarProjeto = () => {
  const trilha = useTrilhaDaSessao("organizacao");
  const { id } = useParams();

  const [searchMetodologias, setSearchMetodologias] = useState("");
  const [searchStatus, setSearchStatus] = useState("");

  const {
    projeto,
    metodologiasInfinite,
    statusListInfinite,
    createProjetoMutation,
    updateProjetoMutation,
  } = useProjeto({
    id,
    projeto: { enabled: !!id },
    metodologiasInfinite: {
      enabled: true,
      consulta: { filtros: { descricao: searchMetodologias || undefined } },
    },
    statusListInfinite: {
      enabled: true,
      consulta: { filtros: { descricao: searchStatus || undefined } },
    },
  });

  const { form: initialValues, selectOptions } = ProjetoFormPresenter({
    projeto: projeto.data?.items[0],
    metodologias: metodologiasInfinite.data,
    status: statusListInfinite.data,
  });

  const form = useForm({
    initialValues,
    validate: schemaResolver(projetoSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && projeto.data?.items[0]) {
      form.setValues(initialValues);
    }

    return () => {
      form.reset();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projeto.data, id]);

  const submit = useCallback(
    async (formData: typeof initialValues) => {
      const parsed = projetoSchema.parse(formData);

      if (id) {
        await updateProjetoMutation.mutateAsync({ id, form: parsed });
        return;
      }

      await createProjetoMutation.mutateAsync(parsed);
    },
    [id, createProjetoMutation, updateProjetoMutation]
  );

  const metodologiasInfiniteScroll = toInfiniteScroll(metodologiasInfinite);
  const statusInfiniteScroll = toInfiniteScroll(statusListInfinite);
  const navigate = useNavigate();

  const links = [
    ...trilha,
    { url: "/projetos", label: "Projetos" },
    {
      url: id ? `/projetos/${id}/editar` : "/projetos/novo",
      label: id ? "Editar" : "Cadastrar",
    },
  ];

  return (
    <Container fluid>
      <Group wrap="wrap" mb="lg">
        <Box>
          <BreadCrumbs links={links} />
          <Title order={3}>{id ? "Editar" : "Cadastrar"} Projeto</Title>
          <Text c="dimmed">{id ? "Editar" : "Cadastrar novo"} projeto</Text>
        </Box>
      </Group>
      <Paper p="xl" mt="lg">
        <form
          onSubmit={form.onSubmit(async (formData) => {
            await submit(formData);
            navigate("/projetos");
          })}
        >
          <Stack gap="md">
            <Grid mb="lg">
              <Grid.Col span={{ base: 12, sm: 4 }}>
                <TextInput
                  required
                  label="Nome do Projeto"
                  placeholder="Ex: Sistema de Gestão"
                  {...form.getInputProps("titulo")}
                />
              </Grid.Col>

              <Grid.Col span={{ base: 12, sm: 4 }}>
                <InfiniteSelect
                  required
                  label="Metodologia"
                  placeholder="(Selecione uma metodologia)"
                  data={selectOptions.metodologias}
                  onSearchChange={setSearchMetodologias}
                  infiniteScroll={metodologiasInfiniteScroll}
                  {...form.getInputProps("metodologiaId")}
                />
              </Grid.Col>

              <Grid.Col span={{ base: 12, sm: 4 }}>
                <InfiniteSelect
                  required
                  label="Status"
                  placeholder="(Selecione um status)"
                  data={selectOptions.status}
                  onSearchChange={setSearchStatus}
                  infiniteScroll={statusInfiniteScroll}
                  {...form.getInputProps("statusId")}
                />
              </Grid.Col>
            </Grid>

            <Grid mb="lg">
              <Grid.Col span={12}>
                <Textarea
                  label="Descrição"
                  placeholder="Descreva o projeto..."
                  rows={4}
                  {...form.getInputProps("descricao")}
                />
              </Grid.Col>
            </Grid>

            <Grid mb="lg">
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
                <DateInput
                  label="Data de Vencimento"
                  {...form.getInputProps("dataVencimento")}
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
