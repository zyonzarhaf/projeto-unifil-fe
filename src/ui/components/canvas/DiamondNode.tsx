import { Badge, Text } from "@mantine/core";
import { Handle, NodeResizer, Position, useReactFlow } from "@xyflow/react";
import type { NodeProps } from "@xyflow/react";
import { memo, useCallback } from "react";

import { EntidadeDoNo } from "./EntidadeDoNo";
import { RotateControl } from "./RotateControl";
import type {
  ResolvedEntidade,
  DiamondNode as DiamondNodeType,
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

const DiamondNodeBase = ({
  id,
  data,
  selected,
}: NodeProps<DiamondNodeType>) => {
  const { updateNodeData } = useReactFlow();

  const rotation = data.rotation ?? 0;
  const totalRotation = 45 + rotation;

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
          transform: `rotate(${totalRotation}deg)`,
          width: "100%",
          height: "100%",
          border: `2px solid ${borderColor}`,
          backgroundColor: "var(--app-bg)",
          position: "relative",
        }}
      >
        {selected && (
          <RotateControl nodeId={id} rotation={rotation} onRotate={onRotate} />
        )}
        <Handle type="target" position={Position.Top} />
        <div
          style={{
            transform: `rotate(-${totalRotation}deg)`,
            textAlign: "center",
            padding: 8,
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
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
            <Text size="xs" lineClamp={2}>
              {data.label}
            </Text>
          )}
        </div>
        <Handle type="source" position={Position.Bottom} />
      </div>
    </>
  );
};

export const DiamondNode = memo(DiamondNodeBase);
