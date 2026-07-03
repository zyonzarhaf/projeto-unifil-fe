import { Badge, Text } from "@mantine/core";
import type { NodeProps } from "@xyflow/react";
import { Handle, NodeResizer, Position, useReactFlow } from "@xyflow/react";
import { memo, useCallback } from "react";

import RotateControl from "./RotateControl";

const TextNode = ({ id, data, selected }: NodeProps) => {
  const { updateNodeData } = useReactFlow();
  const rotation = (data.rotation as number) ?? 0;

  const onRotate = useCallback(
    (deg: number) => updateNodeData(id, { rotation: deg }),
    [id, updateNodeData]
  );

  return (
    <>
      <div
        className="rotatable-node"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        {selected && (
          <RotateControl nodeId={id} rotation={rotation} onRotate={onRotate} />
        )}
        <NodeResizer isVisible={selected} minWidth={60} minHeight={24} />
        <Handle type="target" position={Position.Left} />
        <div className="nodrag" style={{ padding: 4 }}>
          <Text size="sm">
            {String(data.label ?? "")}
          </Text>
          {data.entity_type ? (
            <Badge size="xs" variant="light" mt={2}>
              {String(data.entity_type)}
            </Badge>
          ) : null}
        </div>
        <Handle type="source" position={Position.Right} />
      </div>
    </>
  );
};

export default memo(TextNode);
