import { Badge, Text } from "@mantine/core";
import { Handle, NodeResizer, Position, useReactFlow } from "@xyflow/react";
import type { NodeProps } from "@xyflow/react";
import { memo, useCallback } from "react";

import { EntidadeDoNo } from "./EntidadeDoNo";
import { RotateControl } from "./RotateControl";
import type {
  ResolvedEntidade,
  CircleNode as CircleNodeType,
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

const CircleNodeBase = ({ id, data, selected }: NodeProps<CircleNodeType>) => {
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
      <NodeResizer isVisible={selected} minWidth={80} minHeight={80} />
      <div
        className="rotatable-node"
        style={{
          transform: `rotate(${rotation}deg)`,
          borderRadius: "50%",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 8,
          border: `2px solid ${borderColor}`,
          backgroundColor: "var(--app-bg)",
        }}
      >
        {selected && (
          <RotateControl nodeId={id} rotation={rotation} onRotate={onRotate} />
        )}
        <Handle type="target" position={Position.Left} />

        {isTarefa && (
          <>
            {(entityData as ResolvedTarefa).statusDescricao && (
              <Badge size="xs" variant="light">
                {(entityData as ResolvedTarefa).statusDescricao}
              </Badge>
            )}
            <Text size="10px" fw={600} ta="center" lineClamp={2}>
              {(entityData as ResolvedTarefa).titulo || data.label}
            </Text>
          </>
        )}

        {isEtapa && (
          <>
            <Badge size="xs" variant="light" color="violet">
              Etapa {(entityData as ResolvedEtapa).ordem ?? ""}
            </Badge>
            <Text size="10px" fw={600} ta="center" lineClamp={2}>
              {(entityData as ResolvedEtapa).descricao || data.label}
            </Text>
          </>
        )}

        {isOutra && data.entity_type && (
          <EntidadeDoNo
            tipo={data.entity_type}
            dados={entityData as ResolvedEntidade}
            compacto
          />
        )}

        {!isTarefa && !isEtapa && !isOutra && (
          <Text size="xs" ta="center" lineClamp={2}>
            {data.label}
          </Text>
        )}

        <Handle type="source" position={Position.Right} />
      </div>
    </>
  );
};

export const CircleNode = memo(CircleNodeBase);
