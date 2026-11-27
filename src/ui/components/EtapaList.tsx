import { ActionIcon, Group, Paper, Stack, Text } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconArrowDown, IconArrowUp, IconTrash } from "@tabler/icons-react";

import type { EtapaOutputDto } from "@/core/application-services/types";

type Props = {
  etapas: EtapaOutputDto[];
  onMove: (fromIndex: number, toIndex: number) => void;
  onDelete: (id: number) => void;
  deleting: boolean;
};

export const EtapaList = ({ etapas, onMove, onDelete, deleting }: Props) => {
  if (etapas.length === 0) {
    return (
      <Text c="dimmed" mt="md">
        Nenhuma etapa cadastrada.
      </Text>
    );
  }

  return (
    <Stack gap="sm" mt="md">
      {etapas.map((etapa, index) => (
        <Paper key={etapa.id} p="sm">
          <Group justify="space-between" wrap="nowrap">
            <Group gap="md">
              <Text fw={700} c="dimmed" w={30}>
                {index + 1}
              </Text>
              <div>
                <Text fw={500}>{etapa.descricao}</Text>
                {etapa.duracao != null && (
                  <Text size="sm" c="dimmed">
                    {etapa.duracao} dia(s)
                  </Text>
                )}
              </div>
            </Group>
            <Group gap="xs">
              <ActionIcon
                variant="subtle"
                disabled={index === 0}
                onClick={() => onMove(index, index - 1)}
              >
                <IconArrowUp size={16} />
              </ActionIcon>
              <ActionIcon
                variant="subtle"
                disabled={index === etapas.length - 1}
                onClick={() => onMove(index, index + 1)}
              >
                <IconArrowDown size={16} />
              </ActionIcon>
              <ActionIcon
                variant="subtle"
                loading={deleting}
                onClick={() =>
                  modals.openConfirmModal({
                    title: "Remover etapa",
                    children: (
                      <Text size="sm">
                        Deseja remover a etapa "{etapa.descricao}"?
                      </Text>
                    ),
                    labels: { confirm: "Remover", cancel: "Cancelar" },
                    confirmProps: { color: "red" },
                    onConfirm: () => onDelete(etapa.id),
                  })
                }
              >
                <IconTrash size={16} />
              </ActionIcon>
            </Group>
          </Group>
        </Paper>
      ))}
    </Stack>
  );
};
