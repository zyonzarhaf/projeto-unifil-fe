import {
  Button,
  Grid,
  Group,
  Paper,
  Select,
  Stack,
  TextInput,
  Textarea,
} from "@mantine/core";

import { useProjetoForm } from "../hooks";

const ProjetoForm = ({ id }: { id?: string | undefined }) => {
  const form = useProjetoForm(id);

  return (
    <Paper shadow="sm" p="xl" radius="md" mt="lg">
      <form onSubmit={form.onSubmit(formData => form.submit(formData))}>
        <Stack gap="md">
          <Grid mb="lg">
            <Grid.Col span={{ base: 12, sm: 4 }}>
              <TextInput
                required
                label="Nome do Projeto"
                placeholder="Ex: Sistema de Gestão"
                {...form.getInputProps("titulo")}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, sm: 4 }}>
              <Select
                comboboxProps={{
                  transitionProps: { transition: 'pop', duration: 200 } 
                }}
                required
                searchable
                clearable
                label="Metodologia"
                placeholder="(Selecione uma metodologia)"
                data={form.selectOptions.metodologias}
                {...form.getInputProps("metodologiaId")}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, sm: 4 }}>
              <Select
                comboboxProps={{
                  transitionProps: { transition: 'pop', duration: 200 } 
                }}
                required
                searchable
                clearable
                label="Status"
                placeholder="(Selecione um status)"
                data={form.selectOptions.status}
                {...form.getInputProps("statusId")}
              />
            </Grid.Col>
          </Grid>

          <Grid mb="lg">
            <Grid.Col span={12}>
              <Textarea
                label="Descrição"
                placeholder="Descreva o projeto..."
                rows={4}
                {...form.getInputProps("descricao")}
              />
            </Grid.Col>
          </Grid>

          <Grid mb="lg">
            <Grid.Col span={{ base: 12, sm: 4 }}>
              <TextInput
                type="date"
                label="Data de Início"
                placeholder="Selecione a data"
                {...form.getInputProps("dataInicio")}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, sm: 4 }}>
              <TextInput
                type="date"
                label="Data de Fim"
                placeholder="Selecione a data"
                {...form.getInputProps("dataFim")}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, sm: 4 }}>
              <TextInput
                type="date"
                label="Data de Vencimento"
                placeholder="Selecione a data"
                {...form.getInputProps("dataVencimento")}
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

export default ProjetoForm;
