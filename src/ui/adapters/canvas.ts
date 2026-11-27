import type { Edge, Node } from "@xyflow/react";

import type {
  CanvasEdge,
  CanvasEntityType,
  CanvasNode,
} from "@/core/domain-model/types";

// --- Domain → React Flow ---

const toRfNode = (node: CanvasNode): Node => {
  // In React Flow v12, top-level width/height are used as fixed inline styles
  // which conflicts with NodeResizer. Use style instead for resizable nodes.
  const style: Record<string, unknown> = { ...(node.style ?? {}) };
  if (node.width != null) style.width = node.width;
  if (node.height != null) style.height = node.height;

  return {
    id: node.id,
    type: node.type ?? "rectangle",
    position: node.position ?? { x: 0, y: 0 },
    data: {
      ...node.data,
      entity_type: node.entityType,
      entity_id: node.entityId,
    },
    style,
  };
};

const toRfEdge = (edge: CanvasEdge): Edge => ({
  id: edge.id,
  source: edge.source,
  target: edge.target,
});

// --- React Flow → Domain ---

const fromRfNode = (rfNode: Node): CanvasNode => {
  const {
    entity_type,
    entity_id,
    entityData: _entityData,
    ...restData
  } = rfNode.data as Record<string, unknown>;
  const style = (rfNode.style as Record<string, unknown>) ?? {};
  const width =
    typeof style.width === "number"
      ? style.width
      : (rfNode.measured?.width ?? null);
  const height =
    typeof style.height === "number"
      ? style.height
      : (rfNode.measured?.height ?? null);

  // Remove width/height from persisted style since we store them as separate
  // fields
  const { width: _w, height: _h, ...persistedStyle } = style;

  return {
    id: rfNode.id,
    entityType: (entity_type as CanvasEntityType) ?? null,
    entityId: (entity_id as number) ?? null,
    type: rfNode.type ?? null,
    position: rfNode.position,
    data: restData,
    style: Object.keys(persistedStyle).length > 0 ? persistedStyle : null,
    width: width as number | null,
    height: height as number | null,
  };
};

const fromRfEdge = (rfEdge: Edge): CanvasEdge => ({
  id: rfEdge.id,
  source: rfEdge.source,
  target: rfEdge.target,
});

export const canvas = {
  toRfNodes: (nodes: CanvasNode[]): Node[] => nodes.map(toRfNode),
  toRfEdges: (edges: CanvasEdge[]): Edge[] => edges.map(toRfEdge),

  fromRfNodes: (rfNodes: Node[]): CanvasNode[] => rfNodes.map(fromRfNode),
  fromRfEdges: (rfEdges: Edge[]): CanvasEdge[] => rfEdges.map(fromRfEdge),
};
