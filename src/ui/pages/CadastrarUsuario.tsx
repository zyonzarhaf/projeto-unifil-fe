import {
  Box,
  Button,
  Container,
  Grid,
  Group,
  MultiSelect,
  Paper,
  PasswordInput,
  Select,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { schemaResolver, useForm } from "@mantine/form";
import { useCallback, useEffect } from "react";
import { Navigate, useNavigate, useParams } from "react-router";

import { BreadCrumbs } from "@/ui/components/BreadCrumbs";
import { useAuth } from "@/ui/context/useAuth";
import { useInicio } from "@/ui/hooks/useInicio";
import { usePermissions } from "@/ui/hooks/usePermissions";
import { useUsuario } from "@/ui/hooks/useUsuario";
import { UsuarioFormPresenter } from "@/ui/presenters/UsuarioFormPresenter";
import { usuario as usuarioSchema } from "@/ui/schemas/usuario";

const papelOptions = [
  { value: "administrador", label: "Administrador" },
  { value: "membro", label: "Membro" },
];

export const CadastrarUsuario = () => {
  const inicio = useInicio();
  const { id } = useParams();
  const { can } = usePermissions();
  const { user } = useAuth();

  const {
    usuario,
    organizacoes,
    createUsuarioMutation,
    updateUsuarioMutation,
  } = useUsuario({
    id,
    usuario: { enabled: !!id },
    organizacoes: { enabled: can("usuarios.atribuir-organizacoes") },
  });

  const organizacaoOptions = (organizacoes.data?.items ?? []).map((o) => ({
    value: String(o.id),
    label: o.nome,
  }));

  const { form: initialValues } = UsuarioFormPresenter({
    usuario: usuario.data?.items[0],
    organizacaoId: user?.organizacaoId,
  });

  const form = useForm({
    initialValues,
    validate: (values) => ({
      ...schemaResolver(usuarioSchema)(values),
      ...(can("usuarios.atribuir-organizacoes") &&
        values.organizacoesPapeis.length === 0 && {
          organizacoesPapeis: "Selecione ao menos uma organização",
        }),
    }),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && usuario.data?.items[0]) {
      form.setValues(initialValues);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [usuario.data, id]);

  const submit = useCallback(
    async (formData: typeof initialValues) => {
      const { organizacoesPapeis, ...parsed } = usuarioSchema.parse(formData);
      const podeAtribuirPapel = can("usuarios.atribuir-papel-administrador");
      const vinculos = organizacoesPapeis.map((op) => ({
        organizacaoId: op.organizacaoId,
        ...(podeAtribuirPapel && { papel: op.papel }),
      }));

      const dados = { ...parsed, organizacoesPapeis: vinculos };

      if (id) {
        await updateUsuarioMutation.mutateAsync({ id, form: dados });
        return;
      }

      await createUsuarioMutation.mutateAsync(dados);
    },
    [id, can, createUsuarioMutation, updateUsuarioMutation]
  );

  const isPending =
    createUsuarioMutation.isPending || updateUsuarioMutation.isPending;
  const navigate = useNavigate();

  const canAssignRole = can("usuarios.atribuir-papel-administrador");
  const canAssignOrganizacoes = can("usuarios.atribuir-organizacoes");

  const organizacaoIdsSelecionadas = form.values.organizacoesPapeis.map(
    (op) => op.organizacaoId
  );

  const selecionarOrganizacoes = (organizacaoIds: string[]) => {
    form.setFieldValue(
      "organizacoesPapeis",
      organizacaoIds.map((organizacaoId) => ({
        organizacaoId,
        papel:
          form.values.organizacoesPapeis.find(
            (op) => op.organizacaoId === organizacaoId
          )?.papel ?? null,
      }))
    );
  };

  const nomeDaOrganizacao = (organizacaoId: string) =>
    organizacaoOptions.find((o) => o.value === organizacaoId)?.label ??
    usuario.data?.items[0]?.organizacoesPapeis.find(
      (op) => String(op.organizacaoId) === organizacaoId
    )?.organizacaoNome ??
    organizacaoId;

  const links = [
    inicio,
    // Sem projeto na sessão, o início já é a listagem de usuários
    ...(inicio.url === "/usuarios"
      ? []
      : [{ url: "/usuarios", label: "Listar Usuários" }]),
    {
      url: id ? `/usuarios/${id}/editar` : "/usuarios/novo",
      label: id ? "Editar" : "Cadastrar",
    },
  ];

  // A própria conta segue o fluxo do perfil (só dados pessoais)
  if (id && id === String(user?.id)) {
    return <Navigate to="/perfil" replace />;
  }

  return (
    <Container fluid>
      <Group wrap="wrap" mb="lg">
        <Box>
          <BreadCrumbs links={links} />
          <Title order={3}>{id ? "Editar" : "Cadastrar"} Usuário</Title>
          <Text c="dimmed">
            {id ? "Editar dados do" : "Cadastrar novo"} usuário
          </Text>
        </Box>
      </Group>
      <Paper shadow="sm" p="xl" radius="md" mt="lg">
        <form
          onSubmit={form.onSubmit(async (formData) => {
            await submit(formData);
            navigate("/usuarios");
          })}
        >
          <Stack gap="md">
            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  required
                  label="Nome"
                  placeholder="Ex: João"
                  {...form.getInputProps("nome")}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  required
                  label="Sobrenome"
                  placeholder="Ex: Silva"
                  {...form.getInputProps("sobrenome")}
                />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  required
                  label="Usuário"
                  placeholder="Ex: joao.silva"
                  {...form.getInputProps("usuario")}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  required
                  label="E-mail"
                  placeholder="Ex: joao@email.com"
                  {...form.getInputProps("email")}
                />
              </Grid.Col>
            </Grid>

            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <PasswordInput
                  label="Senha"
                  placeholder={
                    id ? "Deixe vazio para manter" : "Digite a senha"
                  }
                  {...form.getInputProps("senha")}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <PasswordInput
                  label="Confirmação da Senha"
                  placeholder="Repita a senha"
                  {...form.getInputProps("confirmacaoDaSenha")}
                />
              </Grid.Col>
            </Grid>

            {canAssignOrganizacoes && (
              <MultiSelect
                label="Organizações"
                placeholder="(Selecione)"
                data={organizacaoOptions}
                value={organizacaoIdsSelecionadas}
                onChange={selecionarOrganizacoes}
                error={form.errors.organizacoesPapeis}
              />
            )}

            <Grid>
              {form.values.organizacoesPapeis.map((op, index) => (
                <Grid.Col key={op.organizacaoId} span={{ base: 12, sm: 6 }}>
                  <Select
                    label={
                      canAssignOrganizacoes
                        ? `Papel em ${nomeDaOrganizacao(op.organizacaoId)}`
                        : "Papel"
                    }
                    placeholder="(Selecione)"
                    clearable
                    disabled={!canAssignRole}
                    data={papelOptions}
                    {...form.getInputProps(`organizacoesPapeis.${index}.papel`)}
                  />
                </Grid.Col>
              ))}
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
