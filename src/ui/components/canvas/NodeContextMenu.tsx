import { Button, Paper, Stack, Text } from "@mantine/core";
import {
  IconLink,
  IconLinkOff,
  IconPencil,
  IconSquarePlus,
  IconTrash,
} from "@tabler/icons-react";
import { memo } from "react";

import { entidadesDoCanvas, tiposDoCanvas } from "./entidades";
import type { CanvasEntityType } from "./types";

type NodeContextMenuProps = {
  nodeId: string;
  // Entidade vinculada ao nó; nulo quando não há vínculo
  entidade: CanvasEntityType | null;
  podeCriar: Record<CanvasEntityType, boolean>;
  podeEditar: Record<CanvasEntityType, boolean>;
  onClose: () => void;
  onDelete: () => void;
  onBind: () => void;
  onUnbind: () => void;
  onCreate: (entidade: CanvasEntityType) => void;
  onEdit: () => void;
};

const NodeContextMenuBase = ({
  entidade,
  podeCriar,
  podeEditar,
  onClose,
  onDelete,
  onBind,
  onUnbind,
  onCreate,
  onEdit,
}: NodeContextMenuProps) => (
  <Paper p="sm" w={220}>
    <Text size="xs" fw={700} c="dimmed" mb="xs">
      Ações do Nó
    </Text>
    <Stack gap="xs">
      {entidade ? (
        <>
          {podeEditar[entidade] && (
            <Button
              variant="light"
              size="compact-sm"
              fullWidth
              leftSection={<IconPencil size={14} />}
              onClick={onEdit}
            >
              Editar {entidadesDoCanvas[entidade].rotulo.toLowerCase()}
            </Button>
          )}
          <Button
            variant="light"
            size="compact-sm"
            fullWidth
            leftSection={<IconLinkOff size={14} />}
            onClick={onUnbind}
          >
            Desassociar
          </Button>
        </>
      ) : (
        <>
          {tiposDoCanvas
            .filter((tipo) => podeCriar[tipo])
            .map((tipo) => (
              <Button
                key={tipo}
                variant="light"
                size="compact-sm"
                fullWidth
                leftSection={<IconSquarePlus size={14} />}
                onClick={() => onCreate(tipo)}
              >
                {entidadesDoCanvas[tipo].rotulo}
              </Button>
            ))}
          <Button
            variant="light"
            size="compact-sm"
            fullWidth
            leftSection={<IconLink size={14} />}
            onClick={onBind}
          >
            Associar existente
          </Button>
        </>
      )}
      <Button
        variant="light"
        color="red"
        size="compact-sm"
        fullWidth
        leftSection={<IconTrash size={14} />}
        onClick={onDelete}
      >
        Excluir nó
      </Button>
      <Button variant="subtle" size="compact-xs" fullWidth onClick={onClose}>
        Fechar
      </Button>
    </Stack>
  </Paper>
);

export const NodeContextMenu = memo(NodeContextMenuBase);
