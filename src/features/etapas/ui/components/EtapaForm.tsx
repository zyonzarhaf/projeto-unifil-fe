import { Button, Grid, Group, NumberInput, Paper, Stack, TextInput } from "@mantine/core";

import InfiniteSelect from "@/ui/components/InfiniteSelect";

import { useEtapaForm } from "../hooks";

const EtapaForm = ({ id }: { id?: string | undefined }) => {
  const form = useEtapaForm(id);

  return (
    <Paper shadow="sm" p="xl" radius="md" mt="lg">
      <form onSubmit={form.onSubmit((formData) => form.submit(formData))}>
        <Stack gap="md">
          <Grid>
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <TextInput
                required
                label="Descrição"
                placeholder="Ex: Sprint Planning"
                {...form.getInputProps("descricao")}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <InfiniteSelect
                required
                label="Metodologia"
                placeholder="(Selecione)"
                data={form.selectOptions.metodologias}
                onSearchChange={form.setSearchMetodologias}
                infiniteScroll={form.metodologiasInfiniteScroll}
                {...form.getInputProps("metodologiaId")}
              />
            </Grid.Col>
          </Grid>
          <Grid>
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <NumberInput
                label="Duração (dias)"
                placeholder="Ex: 14"
                allowNegative={false}
                {...form.getInputProps("duracao")}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <NumberInput
                label="Ordem"
                placeholder="Ex: 1"
                allowNegative={false}
                {...form.getInputProps("ordem")}
              />
            </Grid.Col>
          </Grid>
          <Group justify="flex-end" mt="xl">
            <Button variant="light" onClick={form.reset} disabled={form.submitting}>
              Apagar Tudo
            </Button>
            <Button type="submit" loading={form.submitting}>
              {id ? "Atualizar" : "Criar"}
            </Button>
          </Group>
        </Stack>
      </form>
    </Paper>
  );
};

export default EtapaForm;
