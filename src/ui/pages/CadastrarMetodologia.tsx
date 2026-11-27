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
import { useMetodologia } from "@/ui/hooks/useMetodologia";
import { useTrilhaDaSessao } from "@/ui/hooks/useTrilhaDaSessao";
import { MetodologiaFormPresenter } from "@/ui/presenters/MetodologiaFormPresenter";

import { metodologia as metodologiaSchema } from "../schemas/metodologia";

export const CadastrarMetodologia = () => {
  const trilha = useTrilhaDaSessao("organizacao");
  const { id } = useParams();

  const { metodologia, createMetodologiaMutation, updateMetodologiaMutation } =
    useMetodologia({ id, metodologia: { enabled: !!id } });

  const { form: initialValues } = MetodologiaFormPresenter({
    metodologia: metodologia.data?.items[0],
  });

  const form = useForm({
    initialValues,
    validate: schemaResolver(metodologiaSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && metodologia.data?.items[0]) {
      form.setValues(initialValues);
    }

    return () => {
      form.reset();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [metodologia.data, id]);

  const submit = useCallback(
    async (formData: typeof initialValues) => {
      const parsed = metodologiaSchema.parse(formData);

      if (id) {
        await updateMetodologiaMutation.mutateAsync({ id, form: parsed });
        return;
      }

      await createMetodologiaMutation.mutateAsync(parsed);
    },
    [id, createMetodologiaMutation, updateMetodologiaMutation]
  );
  const navigate = useNavigate();

  const links = [
    ...trilha,
    { url: "/metodologias", label: "Metodologias" },
    {
      url: id ? `/metodologias/${id}/editar` : "/metodologias/nova",
      label: id ? "Editar" : "Cadastrar",
    },
  ];

  return (
    <Container fluid>
      <Group wrap="wrap" mb="lg">
        <Box>
          <BreadCrumbs links={links} />
          <Title order={3}>{id ? "Editar" : "Cadastrar"} Metodologia</Title>
          <Text c="dimmed">{id ? "Editar" : "Cadastrar nova"} metodologia</Text>
        </Box>
      </Group>
      <Paper p="xl" mt="lg">
        <form
          onSubmit={form.onSubmit(async (formData) => {
            await submit(formData);
            navigate("/metodologias");
          })}
        >
          <Stack gap="md">
            <Grid>
              <Grid.Col span={{ base: 12, md: 6 }}>
                <TextInput
                  required
                  label="Nome da Metodologia"
                  placeholder="Ex: Scrum, Kanban, Waterfall..."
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
