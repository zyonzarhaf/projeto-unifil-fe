import {
  Button,
  Grid,
  Group,
  Paper,
  Stack,
  TextInput,
} from "@mantine/core";
import { useNavigate } from "react-router";

import { useStatusForm } from "../hooks";

const StatusForm = ({ id }: { id?: string | undefined }) => {
  const form = useStatusForm(id);
  const navigate = useNavigate();

  return (
    <Paper shadow="sm" p="xl" radius="md" mt="lg">
      <form
        onSubmit={form.onSubmit(async (formData) => {
          await form.submit(formData);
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
                    await form.submit(formData);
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
  );
};

export default StatusForm;
