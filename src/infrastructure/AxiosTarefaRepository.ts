import type { TarefaRepository } from "@/application-services/TarefaRepository";
import { API_ROUTES } from "@/config/api-routes";
import type { Tarefa } from "@/domain-model";
import { apiClient } from "@/infrastructure";
import type { ApiResponseTransformer } from "@/types";

const AxiosTarefaRepository = (
  apiResponseTransformer: ApiResponseTransformer<Tarefa>
): TarefaRepository => ({
  findTarefas: async (params = {}, options) => {
    const { data } = await apiClient.get(API_ROUTES.TAREFAS, { params, ...(options?.signal && { signal: options.signal }) });
    return apiResponseTransformer.transformApiResponse(data);
  },
  getTarefaById: async (id) => {
    const { data } = await apiClient.get(`${API_ROUTES.TAREFAS}/${id}`);
    return apiResponseTransformer.transformApiResponse(data);
  },
  createTarefa: async (dto) => {
    const { data } = await apiClient.post(API_ROUTES.TAREFAS, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },
  updateTarefaById: async (id, dto) => {
    const { data } = await apiClient.put(`${API_ROUTES.TAREFAS}/${id}`, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },
  deleteTarefaById: async (id) => {
    await apiClient.delete(`${API_ROUTES.TAREFAS}/${id}`);
  },
});

export default AxiosTarefaRepository;
