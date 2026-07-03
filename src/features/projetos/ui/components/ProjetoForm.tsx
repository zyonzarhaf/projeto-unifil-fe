import {
  Button,
  Grid,
  Group,
  Paper,
  Stack,
  TextInput,
  Textarea,
} from "@mantine/core";
import { useNavigate } from "react-router";

import InfiniteSelect from "@/ui/components/InfiniteSelect";

import { useProjetoForm } from "../hooks";

const ProjetoForm = ({ id }: { id?: string | undefined }) => {
  const form = useProjetoForm(id);
  const navigate = useNavigate();

  return (
    <Paper shadow="sm" p="xl" radius="md" mt="lg">
      <form
        onSubmit={form.onSubmit(async (formData) => {
          await form.submit(formData);
          navigate("/projetos");
        })}
      >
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
              <InfiniteSelect
                required
                label="Metodologia"
                placeholder="(Selecione uma metodologia)"
                data={form.selectOptions.metodologias}
                onSearchChange={form.setSearchMetodologias}
                infiniteScroll={form.metodologiasInfiniteScroll}
                {...form.getInputProps("metodologiaId")}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, sm: 4 }}>
              <InfiniteSelect
                required
                label="Status"
                placeholder="(Selecione um status)"
                data={form.selectOptions.status}
                onSearchChange={form.setSearchStatus}
                infiniteScroll={form.statusInfiniteScroll}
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

export default ProjetoForm;
