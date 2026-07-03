import type { ProjetoRepository } from "@/application-services/ProjetoRepository";
import { API_ROUTES } from "@/config/api-routes";
import type { Projeto } from "@/domain-model";
import { apiClient } from "@/infrastructure";
import type { ApiResponseTransformer } from "@/types";

const AxiosProjetoRepository = (
  apiResponseTransformer: ApiResponseTransformer<Projeto>
): ProjetoRepository => ({
  findProjetos: async (params = {}, options) => {
    const { data } = await apiClient.get(API_ROUTES.PROJETOS, { params, ...(options?.signal && { signal: options.signal }) });
    return apiResponseTransformer.transformApiResponse(data);
  },
  getProjetoById: async (id) => {
    const { data } = await apiClient.get(`${API_ROUTES.PROJETOS}/${id}`);
    return apiResponseTransformer.transformApiResponse(data);
  },
  createProjeto: async (dto) => {
    const { data } = await apiClient.post(API_ROUTES.PROJETOS, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },
  updateProjetoById: async (id, dto) => {
    const { data } = await apiClient.put(`${API_ROUTES.PROJETOS}/${id}`, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },
  deleteProjetoById: async (id) => {
    await apiClient.delete(`${API_ROUTES.PROJETOS}/${id}`);
  },
});

export default AxiosProjetoRepository;
