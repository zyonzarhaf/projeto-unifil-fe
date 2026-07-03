import type { ConnectionLineComponentProps, InternalNode } from "@xyflow/react";
import { getBezierPath, useInternalNode } from "@xyflow/react";
import { memo } from "react";

import { getEdgeParams } from "./floatingEdgeUtils";

const FloatingConnectionLine = ({
  toX,
  toY,
  fromNode,
}: ConnectionLineComponentProps) => {
  const sourceNode = useInternalNode(fromNode?.id ?? "");

  if (!sourceNode) return null;

  const targetNode = {
    id: "connection-target",
    internals: { positionAbsolute: { x: toX, y: toY } },
    measured: { width: 1, height: 1 },
  } as unknown as InternalNode;

  const { sx, sy, sourcePos } = getEdgeParams(sourceNode, targetNode);

  const [path] = getBezierPath({
    sourceX: sx,
    sourceY: sy,
    sourcePosition: sourcePos,
    targetX: toX,
    targetY: toY,
  });

  return (
    <g>
      <path
        fill="none"
        stroke="var(--mantine-color-blue-5)"
        strokeWidth={1.5}
        d={path}
      />
      <circle
        cx={toX}
        cy={toY}
        fill="white"
        r={3}
        stroke="var(--mantine-color-blue-5)"
        strokeWidth={1.5}
      />
    </g>
  );
};

export default memo(FloatingConnectionLine);
