import type { CanvasRepository } from "@/core/application-services/types";
import type {
  CanvasEdge,
  CanvasEntityType,
  CanvasNode,
  CanvasState,
} from "@/core/domain-model/types";

import { apiClient } from "../http/apiClient";
import { apiRoutes } from "../http/apiRoutes";
import type { CanvasEdgeDto, CanvasNodeDto, CanvasStateDto } from "../types";

// --- DTO → Domain ---

const toCanvasNode = (dto: CanvasNodeDto): CanvasNode => ({
  id: dto.id,
  entityType: (dto.entity_type as CanvasEntityType) ?? null,
  entityId: dto.entity_id ?? null,
  type: dto.type ?? null,
  position: dto.position ?? { x: 0, y: 0 },
  data: dto.data ?? {},
  style: dto.style ?? null,
  width: dto.width ?? null,
  height: dto.height ?? null,
});

const toCanvasEdge = (dto: CanvasEdgeDto): CanvasEdge => ({
  id: dto.id,
  source: dto.source,
  target: dto.target,
});

// --- Domain → DTO ---

const toCanvasNodeDto = (node: CanvasNode): CanvasNodeDto => ({
  id: node.id,
  entity_type: node.entityType,
  entity_id: node.entityId,
  type: node.type,
  position: node.position,
  data: node.data,
  ...(node.style && { style: node.style }),
  ...(node.width != null && { width: node.width }),
  ...(node.height != null && { height: node.height }),
});

const toCanvasEdgeDto = (edge: CanvasEdge): CanvasEdgeDto => ({
  id: edge.id,
  source: edge.source,
  target: edge.target,
});

const toCanvasState = (dto: CanvasStateDto): CanvasState => ({
  nodes: dto.nodes.map(toCanvasNode),
  edges: dto.edges.map(toCanvasEdge),
  viewport: dto.viewport,
});

const toCanvasStateDto = (state: CanvasState): CanvasStateDto => ({
  nodes: state.nodes.map(toCanvasNodeDto),
  edges: state.edges.map(toCanvasEdgeDto),
  viewport: state.viewport,
});

const EMPTY_STATE: CanvasState = {
  nodes: [],
  edges: [],
  viewport: { x: 0, y: 0, zoom: 1 },
};

export const canvas = (): CanvasRepository => ({
  getCanvas: async (metodologiaId) => {
    const { data } = await apiClient.get(
      `${apiRoutes.METODOLOGIAS}/${metodologiaId}/canvas`
    );
    const json: CanvasStateDto | null =
      data?.data?.canvas_state ?? data?.canvas_state ?? null;
    if (!json) return EMPTY_STATE;

    return toCanvasState(json);
  },

  saveCanvas: async (metodologiaId, state) => {
    const dto = toCanvasStateDto(state);
    await apiClient.put(`${apiRoutes.METODOLOGIAS}/${metodologiaId}/canvas`, {
      canvas_state: dto,
    });
  },
});
