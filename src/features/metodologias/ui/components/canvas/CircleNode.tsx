import { Badge, Text } from "@mantine/core";
import type { NodeProps } from "@xyflow/react";
import { Handle, NodeResizer, Position, useReactFlow } from "@xyflow/react";
import { memo, useCallback } from "react";

import RotateControl from "./RotateControl";

const CircleNode = ({ id, data, selected }: NodeProps) => {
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
        }}
      >
        {selected && (
          <RotateControl nodeId={id} rotation={rotation} onRotate={onRotate} />
        )}
        <NodeResizer isVisible={selected} minWidth={80} minHeight={80} />
        <Handle type="target" position={Position.Left} />
        <Text size="xs" ta="center" lineClamp={2}>
          {String(data.label ?? "")}
        </Text>
        {data.entity_type ? (
          <Badge size="xs" variant="light" mt={4}>
            {String(data.entity_type)}
          </Badge>
        ) : null}
        <Handle type="source" position={Position.Right} />
      </div>
    </>
  );
};

export default memo(CircleNode);
