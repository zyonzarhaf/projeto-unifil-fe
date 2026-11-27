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

  // Contorno: getEdgeParams espera dois InternalNode, mas enquanto a conexão
  // é desenhada só existe a posição do cursor (toX, toY). Criamos um stub
  // mínimo que satisfaz o cálculo de interseção com um nó medido de 1×1 na
  // posição do cursor. O cast é frágil a mudanças nos tipos internos do React
  // Flow, mas não há API pública para calcular a linha de conexão flutuante
  // sem um nó de destino real.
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
