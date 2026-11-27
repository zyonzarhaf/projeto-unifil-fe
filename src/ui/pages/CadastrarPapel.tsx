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
import { usePapel } from "@/ui/hooks/usePapel";
import { useTrilhaDaSessao } from "@/ui/hooks/useTrilhaDaSessao";
import { PapelFormPresenter } from "@/ui/presenters/PapelFormPresenter";

import { papel as papelSchema } from "../schemas/papel";

export const CadastrarPapel = () => {
  const trilha = useTrilhaDaSessao("projeto");
  const { id } = useParams();

  const { papel, createPapelMutation, updatePapelMutation } = usePapel({
    id,
    papel: { enabled: !!id },
  });

  const { form: initialValues } = PapelFormPresenter({
    papel: papel.data?.items[0],
  });

  const form = useForm({
    initialValues,
    validate: schemaResolver(papelSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && papel.data?.items[0]) {
      form.setValues(initialValues);
    }

    return () => {
      form.reset();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [papel.data, id]);

  const submit = useCallback(
    async (formData: typeof initialValues) => {
      const dados = papelSchema.parse(formData);

      if (id) {
        await updatePapelMutation.mutateAsync({ id, form: dados });
        return;
      }

      await createPapelMutation.mutateAsync(dados);
    },
    [id, createPapelMutation, updatePapelMutation]
  );
  const navigate = useNavigate();

  const links = [
    ...trilha,
    { url: "/papeis", label: "Papéis" },
    {
      url: id ? `/papeis/${id}/editar` : "/papeis/novo",
      label: id ? "Editar" : "Cadastrar",
    },
  ];

  return (
    <Container fluid>
      <Group wrap="wrap" mb="lg">
        <Box>
          <BreadCrumbs links={links} />
          <Title order={3}>{id ? "Editar" : "Cadastrar"} Papel</Title>
          <Text c="dimmed">{id ? "Editar" : "Cadastrar novo"} papel</Text>
        </Box>
      </Group>
      <Paper p="xl" mt="lg">
        <form
          onSubmit={form.onSubmit(async (formData) => {
            await submit(formData);
            navigate("/papeis");
          })}
        >
          <Stack gap="md">
            <Grid>
              <Grid.Col span={{ base: 12, md: 6 }}>
                <TextInput
                  required
                  label="Nome do Papel"
                  placeholder="Ex: Gerente de Projeto, Desenvolvedor..."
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
