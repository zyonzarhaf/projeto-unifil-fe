import type {
  CanvasEdgeOutputDto,
  CanvasNodeOutputDto,
  CanvasOutputDto,
  CanvasRepository,
} from "@/core/application-services/types";
import type {
  CanvasEdge,
  CanvasNode,
  CanvasState,
} from "@/core/domain-model/types";

type Dependencias = { canvasRepository: CanvasRepository };

const toCanvasNodeOutputDto = (node: CanvasNode): CanvasNodeOutputDto => ({
  id: node.id,
  entityType: node.entityType,
  entityId: node.entityId,
  type: node.type,
  position: node.position,
  data: node.data,
  style: node.style,
  width: node.width,
  height: node.height,
});

const toCanvasEdgeOutputDto = (edge: CanvasEdge): CanvasEdgeOutputDto => ({
  id: edge.id,
  source: edge.source,
  target: edge.target,
});

const toCanvasOutputDto = (canvas: CanvasState): CanvasOutputDto => ({
  nodes: canvas.nodes.map(toCanvasNodeOutputDto),
  edges: canvas.edges.map(toCanvasEdgeOutputDto),
  viewport: canvas.viewport,
});

// Canvas do projeto da sessão
export const obterCanvas =
  ({ canvasRepository }: Dependencias) =>
  async () =>
    toCanvasOutputDto(await canvasRepository.getCanvas());
