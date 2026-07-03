import type { CanvasRepository } from "./CanvasRepository";

type Dependencies = {
  canvasRepository: CanvasRepository;
};

export type CanvasService = {
  getCanvas: CanvasRepository["getCanvas"];
  saveCanvas: CanvasRepository["saveCanvas"];
};

const CanvasServiceFactory = ({
  canvasRepository,
}: Dependencies): CanvasService => ({
  ...canvasRepository,
});

export default CanvasServiceFactory;
