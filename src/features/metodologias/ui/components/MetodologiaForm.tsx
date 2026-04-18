import {
  Button,
  Grid,
  Group,
  Paper,
  Stack,
  TextInput,
} from "@mantine/core";

import { useMetodologiaForm } from "../hooks";

const MetodologiaForm = ({ id }: { id?: string | undefined }) => {
  const form = useMetodologiaForm(id);

  return (
    <Paper shadow="sm" p="xl" radius="md" mt="lg">
      <form onSubmit={form.onSubmit(formData => form.submit(formData))}>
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
            <Button type="submit" loading={form.submitting}>
              {id ? 'Atualizar' : 'Criar'}
            </Button>
          </Group>
        </Stack>
      </form>
    </Paper>
  );
};

export default MetodologiaForm;
