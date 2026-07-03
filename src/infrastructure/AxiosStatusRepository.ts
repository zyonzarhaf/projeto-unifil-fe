import type { StatusRepository } from "@/application-services/StatusRepository";
import { API_ROUTES } from "@/config/api-routes";
import type { Status } from "@/domain-model";
import { apiClient } from "@/infrastructure";
import type { ApiResponseTransformer } from "@/types";

const AxiosStatusRepository = (
  apiResponseTransformer: ApiResponseTransformer<Status>
): StatusRepository => ({
  findStatus: async (params = {}, options) => {
    const { data } = await apiClient.get(API_ROUTES.STATUS, { params, ...(options?.signal && { signal: options.signal }) });
    return apiResponseTransformer.transformApiResponse(data);
  },
  getStatusById: async (id) => {
    const { data } = await apiClient.get(`${API_ROUTES.STATUS}/${id}`);
    return apiResponseTransformer.transformApiResponse(data);
  },
  createStatus: async (dto) => {
    const { data } = await apiClient.post(API_ROUTES.STATUS, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },
  updateStatusById: async (id, dto) => {
    const { data } = await apiClient.put(`${API_ROUTES.STATUS}/${id}`, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },
  deleteStatusById: async (id) => {
    await apiClient.delete(`${API_ROUTES.STATUS}/${id}`);
  },
});

export default AxiosStatusRepository;
