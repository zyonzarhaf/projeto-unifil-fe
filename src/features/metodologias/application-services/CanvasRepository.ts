import type { CanvasState } from "../domain-model";

export type CanvasRepository = {
  getCanvas: (metodologiaId: number) => Promise<CanvasState>;
  saveCanvas: (metodologiaId: number, state: CanvasState) => Promise<void>;
};
