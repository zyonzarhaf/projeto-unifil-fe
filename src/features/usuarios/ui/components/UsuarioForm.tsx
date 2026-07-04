import {
  Button,
  Grid,
  Group,
  MultiSelect,
  Paper,
  PasswordInput,
  Select,
  Stack,
  TextInput,
} from "@mantine/core";
import { useNavigate } from "react-router";

import usePermissions from "@/ui/hooks/usePermissions";

import { useUsuarioForm } from "../hooks";

const UsuarioForm = ({ id }: { id?: string | undefined }) => {
  const form = useUsuarioForm(id);
  const navigate = useNavigate();
  const { can } = usePermissions();

  return (
    <Paper shadow="sm" p="xl" radius="md" mt="lg">
      <form
        onSubmit={form.onSubmit(async (formData) => {
          await form.submit(formData);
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
                placeholder={id ? "Deixe vazio para manter" : "Digite a senha"}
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

          {can("usuarios.assign-role-admin") && (
            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <Select
                  label="Papel"
                  placeholder="(Selecione)"
                  clearable
                  data={[
                    { value: "admin", label: "Administrador" },
                    { value: "membro", label: "Membro" },
                  ]}
                  {...form.getInputProps("role")}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <MultiSelect
                  label="Organizações"
                  placeholder="(Selecione)"
                  data={form.organizacaoOptions}
                  {...form.getInputProps("organizacaoIds")}
                />
              </Grid.Col>
            </Grid>
          )}

          <Group justify="flex-end" mt="xl">
            <Button
              variant="light"
              onClick={form.reset}
              disabled={form.isPending}
            >
              Apagar Tudo
            </Button>

            {!id && (
              <Button
                variant="outline"
                loading={form.isPending}
                onClick={() =>
                  form.onSubmit(async (formData) => {
                    await form.submit(formData);
                    form.reset();
                  })()
                }
              >
                Salvar e Continuar
              </Button>
            )}

            <Button type="submit" loading={form.isPending}>
              {id ? "Atualizar" : "Salvar e Sair"}
            </Button>
          </Group>
        </Stack>
      </form>
    </Paper>
  );
};

export default UsuarioForm;
