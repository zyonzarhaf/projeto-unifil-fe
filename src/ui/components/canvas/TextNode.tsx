import { Badge, Text } from "@mantine/core";
import { Handle, NodeResizer, Position, useReactFlow } from "@xyflow/react";
import type { NodeProps } from "@xyflow/react";
import { memo, useCallback } from "react";

import { entidadesDoCanvas } from "./entidades";
import { RotateControl } from "./RotateControl";
import type {
  ResolvedEntidade,
  ResolvedEtapa,
  ResolvedTarefa,
  TextNode as TextNodeType,
} from "./types";

const TextNodeBase = ({ id, data, selected }: NodeProps<TextNodeType>) => {
  const { updateNodeData } = useReactFlow();

  const rotation = data.rotation ?? 0;

  const onRotate = useCallback(
    (deg: number) => updateNodeData(id, { rotation: deg }),
    [id, updateNodeData]
  );

  const entityData = data.entityData;
  const isTarefa = data.entity_type === "tarefa" && entityData;
  const isEtapa = data.entity_type === "etapa" && entityData;

  const displayLabel = isTarefa
    ? (entityData as ResolvedTarefa).titulo
    : isEtapa
      ? (entityData as ResolvedEtapa).descricao
      : data.entity_type && entityData
        ? (entityData as ResolvedEntidade).titulo
        : data.label;

  return (
    <>
      <NodeResizer isVisible={selected} minWidth={60} minHeight={24} />
      <div
        className="rotatable-node"
        style={{
          transform: `rotate(${rotation}deg)`,
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderBottom: "2px dashed var(--app-border-subtle)",
        }}
      >
        {selected && (
          <RotateControl nodeId={id} rotation={rotation} onRotate={onRotate} />
        )}
        <Handle type="target" position={Position.Left} />
        <div className="nodrag" style={{ padding: 4 }}>
          <Text size="sm">{displayLabel}</Text>
          {data.entity_type && entityData && (
            <Badge size="xs" variant="light" mt={2}>
              {entidadesDoCanvas[data.entity_type].rotulo}
            </Badge>
          )}
        </div>
        <Handle type="source" position={Position.Right} />
      </div>
    </>
  );
};

export const TextNode = memo(TextNodeBase);
