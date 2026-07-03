import type { CanvasEntityType } from "./CanvasEntityType";

export type CanvasNode = {
  id: string;
  entityType: CanvasEntityType | null;
  entityId: number | null;
  type: string | null;
  position: { x: number; y: number };
  data: Record<string, unknown>;
  style: Record<string, unknown> | null;
  width: number | null;
  height: number | null;
};
