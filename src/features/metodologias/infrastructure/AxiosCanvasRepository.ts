import { API_ROUTES } from "@/config/api-routes";
import { apiClient } from "@/infrastructure";

import type { CanvasRepository } from "../application-services";
import type { CanvasState } from "../domain-model";

import CanvasMapper from "./CanvasMapper";
import type { CanvasStateDto } from "./CanvasStateDto";

const EMPTY_STATE: CanvasState = {
  nodes: [],
  edges: [],
  viewport: { x: 0, y: 0, zoom: 1 },
};

const AxiosCanvasRepository = (): CanvasRepository => ({
  getCanvas: async (metodologiaId) => {
    const { data } = await apiClient.get(
      `${API_ROUTES.METODOLOGIAS}/${metodologiaId}/canvas`
    );
    const json: CanvasStateDto | null =
      data?.data?.canvas_state ?? data?.canvas_state ?? null;
    if (!json) return EMPTY_STATE;
    return CanvasMapper.toCanvasState(json);
  },

  saveCanvas: async (metodologiaId, state) => {
    const dto = CanvasMapper.toCanvasStateDto(state);
    await apiClient.put(
      `${API_ROUTES.METODOLOGIAS}/${metodologiaId}/canvas`,
      { canvas_state: dto }
    );
  },
});

export default AxiosCanvasRepository;
