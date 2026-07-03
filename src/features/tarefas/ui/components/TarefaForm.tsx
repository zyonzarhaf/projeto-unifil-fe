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
import { useNavigate } from "react-router";

import InfiniteSelect from "@/ui/components/InfiniteSelect";

import { useTarefaForm } from "../hooks";

type Props = {
  id?: string | undefined;
  defaultProjetoId?: string | undefined;
};

const TarefaForm = ({ id, defaultProjetoId }: Props) => {
  const form = useTarefaForm(id, { defaultProjetoId });
  const navigate = useNavigate();

  return (
    <Paper shadow="sm" p="xl" radius="md" mt="lg">
      <form
        onSubmit={form.onSubmit(async (formData) => {
          await form.submit(formData);
          navigate("/tarefas");
        })}
      >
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
              <InfiniteSelect
                required
                label="Projeto"
                placeholder="(Selecione)"
                data={form.selectOptions.projetos}
                onSearchChange={form.setSearchProjetos}
                infiniteScroll={form.projetosInfiniteScroll}
                {...form.getInputProps("projetoId")}
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 3 }}>
              <InfiniteSelect
                required
                label="Status"
                placeholder="(Selecione)"
                data={form.selectOptions.status}
                onSearchChange={form.setSearchStatus}
                infiniteScroll={form.statusInfiniteScroll}
                {...form.getInputProps("statusId")}
              />
            </Grid.Col>
          </Grid>

          <Grid>
            <Grid.Col span={{ base: 12, sm: 4 }}>
              <InfiniteSelect
                required
                label="Responsável"
                placeholder="(Selecione)"
                data={form.selectOptions.usuarios}
                onSearchChange={form.setSearchUsuarios}
                infiniteScroll={form.usuariosInfiniteScroll}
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

export default TarefaForm;
