import { Button, Container, Grid, Group, Paper, PasswordInput, Stack, Text, TextInput, Title } from "@mantine/core";
import { useForm } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useService } from "@/ui/context";
import { useAuth } from "@/ui/context";

const Perfil = () => {
  const auth = useAuth();
  const tenantUsuarioService = useService("tenantUsuarioService");
  const queryClient = useQueryClient();
  const me = auth.data?.items[0]?.usuario;

  const form = useForm({
    initialValues: {
      nome: me?.nome ?? "",
      sobrenome: me?.sobrenome ?? "",
      usuario: me?.usuario ?? "",
      email: me?.email ?? "",
      password: "",
      password_confirmation: "",
    },
  });

  const updateMutation = useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      tenantUsuarioService.updateTenantUsuarioById(me!.id, payload),
    onSuccess: () => {
      notifications.show({ title: "Perfil", message: "Perfil atualizado com sucesso!", color: "green" });
      queryClient.invalidateQueries({ queryKey: ["me"] });
      form.setValues({ password: "", password_confirmation: "" });
    },
    onError: (error: Error) => {
      notifications.show({ title: "Perfil", message: error.message, color: "red" });
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    const payload: Record<string, string> = {
      nome: values.nome,
      sobrenome: values.sobrenome,
      usuario: values.usuario,
      email: values.email,
    };
    if (values.password) {
      payload.password = values.password;
      payload.password_confirmation = values.password_confirmation;
    }
    updateMutation.mutate(payload);
  };

  return (
    <Container fluid>
      <Title order={3} mb="xs">Meu Perfil</Title>
      <Text c="dimmed" mb="lg">Atualize suas informações pessoais</Text>

      <Paper shadow="sm" p="xl" radius="md">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap="md">
            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput required label="Nome" {...form.getInputProps("nome")} />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput required label="Sobrenome" {...form.getInputProps("sobrenome")} />
              </Grid.Col>
            </Grid>
            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput required label="Usuário" {...form.getInputProps("usuario")} />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput required label="Email" {...form.getInputProps("email")} />
              </Grid.Col>
            </Grid>
            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <PasswordInput label="Nova Senha (deixe vazio para manter)" {...form.getInputProps("password")} />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <PasswordInput label="Confirmar Senha" {...form.getInputProps("password_confirmation")} />
              </Grid.Col>
            </Grid>
            <Group justify="flex-end" mt="xl">
              <Button type="submit" loading={updateMutation.isPending}>Salvar</Button>
            </Group>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};

export default Perfil;
