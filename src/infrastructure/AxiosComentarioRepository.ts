import type { ComentarioRepository } from "@/application-services/ComentarioRepository";
import { API_ROUTES } from "@/config/api-routes";
import type { Comentario } from "@/domain-model";
import { apiClient } from "@/infrastructure";
import type { ApiResponseTransformer } from "@/types";

const AxiosComentarioRepository = (
  apiResponseTransformer: ApiResponseTransformer<Comentario>
): ComentarioRepository => ({
  findComentarios: async (params = {}, options) => {
    const { data } = await apiClient.get(API_ROUTES.COMENTARIOS, { params, ...(options?.signal && { signal: options.signal }) });
    return apiResponseTransformer.transformApiResponse(data);
  },
  getComentarioById: async (id) => {
    const { data } = await apiClient.get(`${API_ROUTES.COMENTARIOS}/${id}`);
    return apiResponseTransformer.transformApiResponse(data);
  },
  createComentario: async (dto) => {
    const { data } = await apiClient.post(API_ROUTES.COMENTARIOS, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },
  updateComentarioById: async (id, dto) => {
    const { data } = await apiClient.put(`${API_ROUTES.COMENTARIOS}/${id}`, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },
  deleteComentarioById: async (id) => {
    await apiClient.delete(`${API_ROUTES.COMENTARIOS}/${id}`);
  },
});

export default AxiosComentarioRepository;
