import {
  Button,
  Container,
  Grid,
  Group,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";

import type { UsuarioInputDto } from "@/core/application-services/types";
import { useAuth } from "@/ui/context/useAuth";
import { useUsuario } from "@/ui/hooks/useUsuario";

export const Perfil = () => {
  const { user, recarregarSessao } = useAuth();
  const { updateUsuarioMutation } = useUsuario();

  const form = useForm<UsuarioInputDto>({
    initialValues: {
      nome: user?.nome ?? "",
      sobrenome: user?.sobrenome ?? "",
      usuario: user?.usuario ?? "",
      email: user?.email ?? "",
      senha: "",
      confirmacaoDaSenha: "",
    },
  });

  const handleSubmit = (values: UsuarioInputDto) => {
    if (!user) return;
    // O controller de usuários decide o que o próprio usuário pode alterar e
    // reemite o token com os dados novos
    updateUsuarioMutation.mutate(
      { id: String(user.id), form: values },
      {
        onSuccess: () => {
          form.setValues({ senha: "", confirmacaoDaSenha: "" });
          recarregarSessao();
        },
      }
    );
  };

  return (
    <Container fluid>
      <Title order={3} mb="xs">
        Meu Perfil
      </Title>
      <Text c="dimmed" mb="lg">
        Atualize suas informações pessoais
      </Text>

      <Paper p="xl">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap="md">
            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  required
                  label="Nome"
                  {...form.getInputProps("nome")}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  required
                  label="Sobrenome"
                  {...form.getInputProps("sobrenome")}
                />
              </Grid.Col>
            </Grid>
            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  required
                  label="Usuário"
                  {...form.getInputProps("usuario")}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  required
                  label="Email"
                  {...form.getInputProps("email")}
                />
              </Grid.Col>
            </Grid>
            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <PasswordInput
                  label="Nova Senha (deixe vazio para manter)"
                  {...form.getInputProps("senha")}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <PasswordInput
                  label="Confirmar Senha"
                  {...form.getInputProps("confirmacaoDaSenha")}
                />
              </Grid.Col>
            </Grid>
            <Group justify="flex-end" mt="xl">
              <Button type="submit" loading={updateUsuarioMutation.isPending}>
                Salvar
              </Button>
            </Group>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};
