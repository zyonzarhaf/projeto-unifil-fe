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
  Title,
} from "@mantine/core";
import { schemaResolver, useForm } from "@mantine/form";
import { useCallback, useEffect } from "react";
import { useNavigate, useParams } from "react-router";

import { BreadCrumbs } from "@/ui/components/BreadCrumbs";
import { useStatus } from "@/ui/hooks/useStatus";
import { useTrilhaDaSessao } from "@/ui/hooks/useTrilhaDaSessao";
import { StatusFormPresenter } from "@/ui/presenters/StatusFormPresenter";

import { status as statusSchema } from "../schemas/status";

export const CadastrarStatus = () => {
  const trilha = useTrilhaDaSessao("projeto");
  const { id } = useParams();

  const { status, createStatusMutation, updateStatusMutation } = useStatus({
    id,
    status: { enabled: !!id },
  });

  const { form: initialValues } = StatusFormPresenter({
    status: status.data?.items[0],
  });

  const form = useForm({
    initialValues,
    validate: schemaResolver(statusSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && status.data?.items[0]) {
      form.setValues(initialValues);
    }

    return () => {
      form.reset();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status.data, id]);

  const submit = useCallback(
    async (formData: typeof initialValues) => {
      // O backend grava o status no projeto selecionado na sessão
      const parsed = statusSchema.parse(formData);

      if (id) {
        await updateStatusMutation.mutateAsync({ id, form: parsed });
        return;
      }

      await createStatusMutation.mutateAsync(parsed);
    },
    [id, createStatusMutation, updateStatusMutation]
  );
  const navigate = useNavigate();

  const links = [
    ...trilha,
    { url: "/status", label: "Status" },
    {
      url: id ? `/status/${id}/editar` : "/status/novo",
      label: id ? "Editar" : "Cadastrar",
    },
  ];

  return (
    <Container fluid>
      <Group wrap="wrap" mb="lg">
        <Box>
          <BreadCrumbs links={links} />
          <Title order={3}>{id ? "Editar" : "Cadastrar"} Status</Title>
          <Text c="dimmed">{id ? "Editar" : "Cadastrar novo"} status</Text>
        </Box>
      </Group>
      <Paper p="xl" mt="lg">
        <form
          onSubmit={form.onSubmit(async (formData) => {
            await submit(formData);
            navigate("/status");
          })}
        >
          <Stack gap="md">
            <Grid>
              <Grid.Col span={{ base: 12, md: 6 }}>
                <TextInput
                  required
                  label="Nome do Status"
                  placeholder="Ex: Em Andamento, Concluído, Cancelado..."
                  {...form.getInputProps("descricao")}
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
