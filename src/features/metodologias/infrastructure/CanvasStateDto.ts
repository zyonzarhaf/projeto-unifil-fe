export type CanvasNodeDto = {
  id: string;
  entity_type: string | null;
  entity_id: number | null;
  type: string | null;
  position: { x: number; y: number };
  data: Record<string, unknown>;
  style?: Record<string, unknown>;
  width?: number;
  height?: number;
  [key: string]: unknown;
};

export type CanvasEdgeDto = {
  id: string;
  source: string;
  target: string;
  [key: string]: unknown;
};

export type CanvasStateDto = {
  nodes: CanvasNodeDto[];
  edges: CanvasEdgeDto[];
  viewport: { x: number; y: number; zoom: number };
};
