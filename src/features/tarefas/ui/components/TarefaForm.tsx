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

import { useTarefaForm } from "../hooks";

type Props = {
  id?: string | undefined;
  defaultProjetoId?: string | undefined;
};

const TarefaForm = ({ id, defaultProjetoId }: Props) => {
  const form = useTarefaForm(id, { defaultProjetoId });

  return (
    <Paper shadow="sm" p="xl" radius="md" mt="lg">
      <form onSubmit={form.onSubmit((formData) => form.submit(formData))}>
        <Stack gap="md">
          <Grid>
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <TextInput
                required
                label="Título"
                placeholder="Ex: Implementar login"
                {...form.getInputProps("titulo")}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 3 }}>
              <Select
                comboboxProps={{ transitionProps: { transition: "pop", duration: 200 } }}
                required
                searchable
                clearable={!defaultProjetoId}
                disabled={!!defaultProjetoId}
                label="Projeto"
                placeholder="(Selecione)"
                data={form.selectOptions.projetos}
                {...form.getInputProps("projetoId")}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 3 }}>
              <Select
                comboboxProps={{ transitionProps: { transition: "pop", duration: 200 } }}
                required
                searchable
                clearable
                label="Status"
                placeholder="(Selecione)"
                data={form.selectOptions.status}
                {...form.getInputProps("statusId")}
              />
            </Grid.Col>
          </Grid>

          <Grid>
            <Grid.Col span={{ base: 12, sm: 4 }}>
              <Select
                comboboxProps={{ transitionProps: { transition: "pop", duration: 200 } }}
                required
                searchable
                clearable
                label="Responsável"
                placeholder="(Selecione)"
                data={form.selectOptions.usuarios}
                {...form.getInputProps("usuarioId")}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 4 }}>
              <Select
                comboboxProps={{ transitionProps: { transition: "pop", duration: 200 } }}
                searchable
                clearable
                label="Etapa"
                placeholder={form.values.projetoId ? "(Selecione)" : "(Selecione um projeto primeiro)"}
                disabled={!form.values.projetoId}
                data={form.selectOptions.etapas}
                {...form.getInputProps("etapaId")}
              />
            </Grid.Col>
          </Grid>

          <Grid>
            <Grid.Col span={12}>
              <Textarea
                label="Descrição"
                placeholder="Descreva a tarefa..."
                rows={4}
                {...form.getInputProps("descricao")}
              />
            </Grid.Col>
          </Grid>

          <Grid>
            <Grid.Col span={{ base: 12, sm: 4 }}>
              <TextInput
                type="date"
                label="Data de Início"
                {...form.getInputProps("dataInicio")}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 4 }}>
              <TextInput
                type="date"
                label="Data de Fim"
                {...form.getInputProps("dataFim")}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 4 }}>
              <TextInput
                type="date"
                label="Data de Vencimento"
                {...form.getInputProps("dataVencimento")}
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

export default TarefaForm;
