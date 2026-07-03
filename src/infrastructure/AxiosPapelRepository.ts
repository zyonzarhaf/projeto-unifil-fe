import type { PapelRepository } from "@/application-services/PapelRepository";
import { API_ROUTES } from "@/config/api-routes";
import type { Papel } from "@/domain-model";
import { apiClient } from "@/infrastructure";
import type { ApiResponseTransformer } from "@/types";

const AxiosPapelRepository = (
  apiResponseTransformer: ApiResponseTransformer<Papel>
): PapelRepository => ({
  findPapeis: async (params = {}, options) => {
    const { data } = await apiClient.get(API_ROUTES.PAPEIS, { params, ...(options?.signal && { signal: options.signal }) });
    return apiResponseTransformer.transformApiResponse(data);
  },
  getPapelById: async (id) => {
    const { data } = await apiClient.get(`${API_ROUTES.PAPEIS}/${id}`);
    return apiResponseTransformer.transformApiResponse(data);
  },
  createPapel: async (dto) => {
    const { data } = await apiClient.post(API_ROUTES.PAPEIS, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },
  updatePapelById: async (id, dto) => {
    const { data } = await apiClient.put(`${API_ROUTES.PAPEIS}/${id}`, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },
  deletePapelById: async (id) => {
    await apiClient.delete(`${API_ROUTES.PAPEIS}/${id}`);
  },
});

export default AxiosPapelRepository;
