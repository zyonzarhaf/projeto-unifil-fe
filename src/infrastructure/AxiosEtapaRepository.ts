import type { EtapaRepository } from "@/application-services/EtapaRepository";
import { API_ROUTES } from "@/config/api-routes";
import type { Etapa } from "@/domain-model";
import { apiClient } from "@/infrastructure";
import type { ApiResponseTransformer } from "@/types";

const AxiosEtapaRepository = (
  apiResponseTransformer: ApiResponseTransformer<Etapa>
): EtapaRepository => ({
  findEtapas: async (params = {}, options) => {
    const { data } = await apiClient.get(API_ROUTES.ETAPAS, { params, ...(options?.signal && { signal: options.signal }) });
    return apiResponseTransformer.transformApiResponse(data);
  },
  getEtapaById: async (id) => {
    const { data } = await apiClient.get(`${API_ROUTES.ETAPAS}/${id}`);
    return apiResponseTransformer.transformApiResponse(data);
  },
  createEtapa: async (dto) => {
    const { data } = await apiClient.post(API_ROUTES.ETAPAS, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },
  updateEtapaById: async (id, dto) => {
    const { data } = await apiClient.put(`${API_ROUTES.ETAPAS}/${id}`, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },
  deleteEtapaById: async (id) => {
    await apiClient.delete(`${API_ROUTES.ETAPAS}/${id}`);
  },
});

export default AxiosEtapaRepository;
