import { Button, Grid, Group, NumberInput, Paper, TextInput } from "@mantine/core";
import type { UseFormReturnType } from "@mantine/form";

type EtapaFormValues = { descricao: string; duracao: number | null };

type Props = {
  form: UseFormReturnType<EtapaFormValues>;
  onSubmit: (values: EtapaFormValues) => void;
  loading: boolean;
};

const EtapaForm = ({ form, onSubmit, loading }: Props) => (
  <Paper shadow="sm" p="xl" radius="md" mt="lg">
    <form onSubmit={form.onSubmit(onSubmit)}>
      <Grid>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <TextInput
            required
            label="Descrição"
            placeholder="Descrição da etapa"
            {...form.getInputProps("descricao")}
          />
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 3 }}>
          <NumberInput
            label="Duração (dias)"
            placeholder="Opcional"
            min={1}
            {...form.getInputProps("duracao")}
          />
        </Grid.Col>
      </Grid>
      <Group justify="flex-end" mt="xl">
        <Button type="submit" loading={loading}>
          Adicionar Etapa
        </Button>
      </Group>
    </form>
  </Paper>
);

export default EtapaForm;
