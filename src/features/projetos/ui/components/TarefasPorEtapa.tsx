import { ActionIcon, Badge, Divider, Group, Paper, Stack, Text } from "@mantine/core";
import { IconEye, IconPencil } from "@tabler/icons-react";
import { NavLink } from "react-router";

import type { Etapa, Tarefa } from "@/domain-model";

type Props = {
  etapas: Etapa[];
  tarefasPorEtapa: Map<number | null, Tarefa[]>;
};

const TarefaRow = ({ tarefa }: { tarefa: Tarefa }) => (
  <Group justify="space-between" p="xs">
    <Text size="sm">{tarefa.titulo}</Text>
    <Group gap="xs">
      {tarefa.status && <Badge size="sm" variant="light">{tarefa.status.descricao}</Badge>}
      {tarefa.dataVencimento && <Text size="xs" c="dimmed">{tarefa.dataVencimento}</Text>}
      <ActionIcon variant="subtle" size="sm" component={NavLink} to={`/tarefas/${tarefa.id}`} title="Ver">
        <IconEye size={14} />
      </ActionIcon>
      <ActionIcon variant="subtle" size="sm" component={NavLink} to={`/tarefas/${tarefa.id}/editar`} title="Editar">
        <IconPencil size={14} />
      </ActionIcon>
    </Group>
  </Group>
);

const TarefasPorEtapa = ({ etapas, tarefasPorEtapa }: Props) => {
  const sorted = [...etapas].sort((a, b) => (a.ordem ?? 0) - (b.ordem ?? 0));
  const semEtapa = tarefasPorEtapa.get(null) ?? [];

  return (
    <Stack>
      {sorted.map((etapa) => {
        const tarefas = tarefasPorEtapa.get(etapa.id) ?? [];
        return (
          <Paper key={etapa.id} p="md" withBorder>
            <Text fw={600} mb="xs">{etapa.descricao}</Text>
            <Divider mb="xs" />
            {tarefas.length === 0 ? (
              <Text size="sm" c="dimmed">Nenhuma tarefa</Text>
            ) : (
              tarefas.map((t) => <TarefaRow key={t.id} tarefa={t} />)
            )}
          </Paper>
        );
      })}
      {semEtapa.length > 0 && (
        <Paper p="md" withBorder>
          <Text fw={600} mb="xs">Sem etapa</Text>
          <Divider mb="xs" />
          {semEtapa.map((t) => <TarefaRow key={t.id} tarefa={t} />)}
        </Paper>
      )}
    </Stack>
  );
};

export default TarefasPorEtapa;
