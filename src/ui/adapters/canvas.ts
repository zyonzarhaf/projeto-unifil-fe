import type { Edge, Node } from "@xyflow/react";

import type {
  CanvasEdgeInputDto,
  CanvasNodeInputDto,
} from "@/core/application-services/types";
import type { CanvasNodeData } from "@/ui/components/canvas/types";
import type { CanvasViewModel } from "@/ui/presenters/CanvasPresenter";

// --- View model → React Flow ---

const toRfNode = (no: CanvasViewModel["nos"][number]): Node<CanvasNodeData> => {
  // In React Flow v12, top-level width/height are used as fixed inline styles
  // which conflicts with NodeResizer. Use style instead for resizable nodes.
  const style: Record<string, unknown> = { ...no.estilo };
  if (no.largura != null) style.width = no.largura;
  if (no.altura != null) style.height = no.altura;

  return {
    id: no.id,
    type: no.tipo,
    position: no.posicao,
    data: {
      ...no.dados,
      label: no.rotulo,
      rotation: no.rotacao,
      entity_type: no.entidade?.tipo ?? null,
      entity_id: no.entidade?.id ?? null,
    },
    style,
  };
};

const toRfEdge = (aresta: CanvasViewModel["arestas"][number]): Edge => ({
  id: aresta.id,
  source: aresta.origem,
  target: aresta.destino,
});

// --- React Flow → DTO ---

const fromRfNode = (rfNode: Node): CanvasNodeInputDto => {
  // entityData e pendente só existem na tela
  const {
    entity_type,
    entity_id,
    entity_ref,
    entityData: _entityData,
    pendente: _pendente,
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
    entityType: typeof entity_type === "string" ? entity_type : null,
    entityId: (entity_id as number) ?? null,
    entityRef: typeof entity_ref === "string" ? entity_ref : null,
    type: rfNode.type ?? null,
    position: rfNode.position,
    data: restData,
    style: Object.keys(persistedStyle).length > 0 ? persistedStyle : null,
    width: width as number | null,
    height: height as number | null,
  };
};

const fromRfEdge = (rfEdge: Edge): CanvasEdgeInputDto => ({
  id: rfEdge.id,
  source: rfEdge.source,
  target: rfEdge.target,
});

export const canvas = {
  toRfNodes: (nos: CanvasViewModel["nos"]): Node<CanvasNodeData>[] =>
    nos.map(toRfNode),
  toRfEdges: (arestas: CanvasViewModel["arestas"]): Edge[] =>
    arestas.map(toRfEdge),

  fromRfNodes: (rfNodes: Node[]): CanvasNodeInputDto[] =>
    rfNodes.map(fromRfNode),
  fromRfEdges: (rfEdges: Edge[]): CanvasEdgeInputDto[] =>
    rfEdges.map(fromRfEdge),
};
