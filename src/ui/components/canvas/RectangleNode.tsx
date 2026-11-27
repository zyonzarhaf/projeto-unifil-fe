import { Badge, Group, Text } from "@mantine/core";
import { Handle, NodeResizer, Position, useReactFlow } from "@xyflow/react";
import type { NodeProps } from "@xyflow/react";
import { memo, useCallback } from "react";

import { EntidadeDoNo } from "./EntidadeDoNo";
import { RotateControl } from "./RotateControl";
import type {
  ResolvedEntidade,
  RectangleNode as RectangleNodeType,
  ResolvedEtapa,
  ResolvedTarefa,
} from "./types";

function getStatusBorderColor(entityData: ResolvedTarefa): string {
  const desc = entityData.statusDescricao?.toLowerCase() ?? "";
  if (desc.includes("conclu")) return "var(--app-state-success)";
  if (desc.includes("andamento") || desc.includes("progresso"))
    return "var(--app-accent-bg)";
  if (desc.includes("bloque") || desc.includes("cancel"))
    return "var(--app-state-error)";
  return "var(--app-border-subtle)";
}

const RectangleNodeBase = ({
  id,
  data,
  selected,
}: NodeProps<RectangleNodeType>) => {
  const { updateNodeData } = useReactFlow();

  const rotation = data.rotation ?? 0;

  const onRotate = useCallback(
    (deg: number) => updateNodeData(id, { rotation: deg }),
    [id, updateNodeData]
  );

  const entityData = data.entityData;
  const isTarefa = data.entity_type === "tarefa" && entityData;
  const isEtapa = data.entity_type === "etapa" && entityData;
  const isOutra = !!entityData && !!data.entity_type && !isTarefa && !isEtapa;

  let borderColor = "var(--app-border-subtle)";
  if (isTarefa) {
    borderColor = getStatusBorderColor(entityData as ResolvedTarefa);
  }

  return (
    <>
      <NodeResizer isVisible={selected} minWidth={80} minHeight={40} />
      <div
        className="rotatable-node"
        style={{
          transform: `rotate(${rotation}deg)`,
          width: "100%",
          height: "100%",
          border: `2px solid ${borderColor}`,
          backgroundColor: "var(--app-bg)",
          borderRadius: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 8,
          gap: 4,
        }}
      >
        {selected && (
          <RotateControl nodeId={id} rotation={rotation} onRotate={onRotate} />
        )}
        <Handle type="target" position={Position.Left} />

        {isTarefa && (
          <>
            {(entityData as ResolvedTarefa).statusDescricao && (
              <Badge
                size="xs"
                color={
                  borderColor === "var(--app-border-subtle)" ? "gray" : "blue"
                }
                variant="light"
              >
                {(entityData as ResolvedTarefa).statusDescricao}
              </Badge>
            )}
            <Text size="xs" fw={600} ta="center" lineClamp={2}>
              {(entityData as ResolvedTarefa).titulo || data.label}
            </Text>
            <Group gap={4} justify="center" wrap="nowrap">
              {(entityData as ResolvedTarefa).userName && (
                <Text size="10px" c="dimmed" lineClamp={1}>
                  {(entityData as ResolvedTarefa).userName}
                </Text>
              )}
              {(entityData as ResolvedTarefa).prioridade && (
                <Text size="10px" c="dimmed">
                  {(entityData as ResolvedTarefa).prioridade}
                </Text>
              )}
            </Group>
          </>
        )}

        {isEtapa && (
          <>
            <Badge size="xs" variant="light" color="violet">
              Etapa {(entityData as ResolvedEtapa).ordem ?? ""}
            </Badge>
            <Text size="xs" fw={600} ta="center" lineClamp={2}>
              {(entityData as ResolvedEtapa).descricao || data.label}
            </Text>
            {(entityData as ResolvedEtapa).duracao != null && (
              <Text size="10px" c="dimmed">
                {(entityData as ResolvedEtapa).duracao} dias
              </Text>
            )}
          </>
        )}

        {isOutra && data.entity_type && (
          <EntidadeDoNo
            tipo={data.entity_type}
            dados={entityData as ResolvedEntidade}
          />
        )}

        {!isTarefa && !isEtapa && !isOutra && (
          <>
            <Text size="sm" lineClamp={2} ta="center">
              {data.label}
            </Text>
            {data.entity_type && (
              <Badge size="xs" variant="light" mt={2}>
                {data.entity_type}
              </Badge>
            )}
          </>
        )}

        <Handle type="source" position={Position.Right} />
      </div>
    </>
  );
};

export const RectangleNode = memo(RectangleNodeBase);
