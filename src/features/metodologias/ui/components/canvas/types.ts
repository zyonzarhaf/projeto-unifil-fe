import type { Edge, Node } from "@xyflow/react";

import type { CanvasEntityType } from "../../../domain-model";

export type ResolvedEtapa = {
  descricao: string;
  ordem: number | null;
  duracao: number | null;
};

export type ResolvedTarefa = {
  titulo: string;
  statusDescricao: string | null;
  statusCor: string | null;
  userName: string | null;
  prioridade: string | null;
};

export type CanvasNodeData = {
  label: string;
  rotation?: number;
  entity_type: CanvasEntityType | null;
  entity_id: number | null;
  entityData?: ResolvedEtapa | ResolvedTarefa | undefined;
};

export type RectangleNode = Node<CanvasNodeData, "rectangle">;
export type CircleNode = Node<CanvasNodeData, "circle">;
export type DiamondNode = Node<CanvasNodeData, "diamond">;
export type TextNode = Node<CanvasNodeData, "text">;

export type CanvasNodeType =
  | RectangleNode
  | CircleNode
  | DiamondNode
  | TextNode;

export type CanvasEdgeType = Edge;
