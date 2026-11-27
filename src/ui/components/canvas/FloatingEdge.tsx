import type { EdgeProps } from "@xyflow/react";
import { BaseEdge, getBezierPath, useInternalNode } from "@xyflow/react";
import { memo } from "react";

import { getEdgeParams } from "./floatingEdgeUtils";

const FloatingEdgeBase = ({
  id,
  source,
  target,
  markerEnd,
  style,
}: EdgeProps) => {
  const sourceNode = useInternalNode(source);
  const targetNode = useInternalNode(target);

  if (!sourceNode || !targetNode) return null;

  const { sx, sy, tx, ty, sourcePos, targetPos } = getEdgeParams(
    sourceNode,
    targetNode
  );

  const [edgePath] = getBezierPath({
    sourceX: sx,
    sourceY: sy,
    sourcePosition: sourcePos,
    targetX: tx,
    targetY: ty,
    targetPosition: targetPos,
  });

  return (
    <BaseEdge
      id={id}
      path={edgePath}
      {...(markerEnd && { markerEnd })}
      {...(style && { style })}
    />
  );
};

export const FloatingEdge = memo(FloatingEdgeBase);
