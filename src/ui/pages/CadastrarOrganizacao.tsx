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
import { useOrganizacao } from "@/ui/hooks/useOrganizacao";
import { OrganizacaoFormPresenter } from "@/ui/presenters/OrganizacaoFormPresenter";
import { organizacao as organizacaoSchema } from "@/ui/schemas/organizacao";

export const CadastrarOrganizacao = () => {
  const { id } = useParams();

  const { organizacao, createOrganizacaoMutation, updateOrganizacaoMutation } =
    useOrganizacao({ id, organizacao: { enabled: !!id } });

  const { form: initialValues } = OrganizacaoFormPresenter({
    organizacao: organizacao.data?.items[0],
  });

  const form = useForm({
    initialValues,
    validate: schemaResolver(organizacaoSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && organizacao.data?.items[0]) {
      form.setValues(initialValues);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [organizacao.data, id]);

  const submit = useCallback(
    async (formData: typeof initialValues) => {
      const parsed = organizacaoSchema.parse(formData);

      if (id) {
        await updateOrganizacaoMutation.mutateAsync({ id, form: parsed });
        return;
      }

      await createOrganizacaoMutation.mutateAsync(parsed);
    },
    [id, createOrganizacaoMutation, updateOrganizacaoMutation]
  );

  const isPending =
    createOrganizacaoMutation.isPending || updateOrganizacaoMutation.isPending;
  const navigate = useNavigate();

  const links = [
    { url: "/organizacoes", label: "Listar Organizações" },
    {
      url: id ? `/organizacoes/${id}/editar` : "/organizacoes/nova",
      label: id ? "Editar" : "Cadastrar",
    },
  ];

  return (
    <Container fluid>
      <Group wrap="wrap" mb="lg">
        <Box>
          <BreadCrumbs links={links} />
          <Title order={3}>{id ? "Editar" : "Cadastrar"} Organização</Title>
          <Text c="dimmed">
            {id ? "Editar dados da" : "Cadastrar nova"} organização
          </Text>
        </Box>
      </Group>
      <Paper shadow="sm" p="xl" radius="md" mt="lg">
        <form
          onSubmit={form.onSubmit(async (formData) => {
            await submit(formData);
            navigate("/organizacoes");
          })}
        >
          <Stack gap="md">
            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  required
                  label="Nome"
                  placeholder="Ex: UniFil"
                  {...form.getInputProps("nome")}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  label="Slug"
                  placeholder="Ex: unifil"
                  {...form.getInputProps("slug")}
                />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  label="E-mail"
                  placeholder="Ex: contato@unifil.br"
                  {...form.getInputProps("email")}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  label="CPF/CNPJ"
                  placeholder="Ex: 00.000.000/0000-00"
                  {...form.getInputProps("cpfCnpj")}
                />
              </Grid.Col>
            </Grid>

            <Group justify="flex-end" mt="xl">
              <Button variant="light" onClick={form.reset} disabled={isPending}>
                Apagar Tudo
              </Button>

              {!id && (
                <Button
                  variant="outline"
                  loading={isPending}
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

              <Button type="submit" loading={isPending}>
                {id ? "Atualizar" : "Salvar e Sair"}
              </Button>
            </Group>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};
