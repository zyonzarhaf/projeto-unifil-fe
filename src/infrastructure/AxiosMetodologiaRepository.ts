import type { MetodologiaRepository } from "@/application-services/MetodologiaRepository";
import { API_ROUTES } from "@/config/api-routes";
import type { Metodologia } from "@/domain-model";
import { apiClient } from "@/infrastructure";
import type { ApiResponseTransformer } from "@/types";

const AxiosMetodologiaRepository = (
  apiResponseTransformer: ApiResponseTransformer<Metodologia>
): MetodologiaRepository => ({
  findMetodologias: async (params = {}, options) => {
    const { data } = await apiClient.get(API_ROUTES.METODOLOGIAS, { params, ...(options?.signal && { signal: options.signal }) });
    return apiResponseTransformer.transformApiResponse(data);
  },
  getMetodologiaById: async (id) => {
    const { data } = await apiClient.get(`${API_ROUTES.METODOLOGIAS}/${id}`);
    return apiResponseTransformer.transformApiResponse(data);
  },
  createMetodologia: async (dto) => {
    const { data } = await apiClient.post(API_ROUTES.METODOLOGIAS, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },
  updateMetodologiaById: async (id, dto) => {
    const { data } = await apiClient.put(`${API_ROUTES.METODOLOGIAS}/${id}`, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },
  deleteMetodologiaById: async (id) => {
    await apiClient.delete(`${API_ROUTES.METODOLOGIAS}/${id}`);
  },
});

export default AxiosMetodologiaRepository;
