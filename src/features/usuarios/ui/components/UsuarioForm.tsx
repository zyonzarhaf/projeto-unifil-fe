import { Button, Grid, Group, Paper, PasswordInput, Stack, TextInput } from "@mantine/core";

import { useTenantUsuarioForm } from "../hooks";

const UsuarioForm = ({ id }: { id?: string }) => {
  const form = useTenantUsuarioForm(id);

  return (
    <Paper shadow="sm" p="xl" radius="md" mt="lg">
      <form onSubmit={form.onSubmit((formData) => form.submit(formData))}>
        <Stack gap="md">
          <Grid>
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <TextInput required label="Nome" placeholder="Ex: João" {...form.getInputProps("nome")} />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <TextInput required label="Sobrenome" placeholder="Ex: Silva" {...form.getInputProps("sobrenome")} />
            </Grid.Col>
          </Grid>
          <Grid>
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <TextInput required label="Usuário" placeholder="Ex: joao.silva" {...form.getInputProps("usuario")} />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <TextInput required label="Email" placeholder="Ex: joao@email.com" {...form.getInputProps("email")} />
            </Grid.Col>
          </Grid>
          <Grid>
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <PasswordInput
                label={id ? "Nova Senha (deixe vazio para manter)" : "Senha"}
                required={!id}
                placeholder="Mínimo 8 caracteres"
                {...form.getInputProps("password")}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <PasswordInput
                label="Confirmar Senha"
                required={!id}
                placeholder="Repita a senha"
                {...form.getInputProps("password_confirmation")}
              />
            </Grid.Col>
          </Grid>
          <Group justify="flex-end" mt="xl">
            <Button variant="light" onClick={form.reset} disabled={form.submitting}>Apagar Tudo</Button>
            <Button type="submit" loading={form.submitting}>{id ? "Atualizar" : "Criar"}</Button>
          </Group>
        </Stack>
      </form>
    </Paper>
  );
};

export default UsuarioForm;
