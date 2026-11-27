import type { ConnectionLineComponentProps, InternalNode } from "@xyflow/react";
import { getBezierPath, useInternalNode } from "@xyflow/react";
import { memo } from "react";

import { getEdgeParams } from "./floatingEdgeUtils";

const FloatingConnectionLineBase = ({
  toX,
  toY,
  fromNode,
}: ConnectionLineComponentProps) => {
  const sourceNode = useInternalNode(fromNode?.id ?? "");

  if (!sourceNode) return null;

  // Workaround: getEdgeParams expects two InternalNode objects, but during
  // connection drawing we only have the cursor position (toX, toY). We create
  // a minimal stub that satisfies the intersection math with a 1×1 measured
  // node at the cursor position. This cast is fragile against React Flow
  // internal type changes but there is no public API for floating connection
  // line calculation without a real target node.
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
        stroke="var(--app-accent-bg)"
        strokeWidth={1.5}
        d={path}
      />
      <circle
        cx={toX}
        cy={toY}
        fill="white"
        r={3}
        stroke="var(--app-accent-bg)"
        strokeWidth={1.5}
      />
    </g>
  );
};

export const FloatingConnectionLine = memo(FloatingConnectionLineBase);
