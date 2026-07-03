import type { TenantUsuario, TenantUsuarioRepository } from "@/application-services/TenantUsuarioRepository";
import { API_ROUTES } from "@/config/api-routes";
import { apiClient } from "@/infrastructure";
import type { ApiResponseTransformer } from "@/types";

const AxiosTenantUsuarioRepository = (
  apiResponseTransformer: ApiResponseTransformer<TenantUsuario>
): TenantUsuarioRepository => ({
  findTenantUsuarios: async (params = {}) => {
    const { data } = await apiClient.get(API_ROUTES.USUARIOS, { params });
    return apiResponseTransformer.transformApiResponse(data);
  },
  getTenantUsuarioById: async (id) => {
    const { data } = await apiClient.get(`${API_ROUTES.USUARIOS}/${id}`);
    return apiResponseTransformer.transformApiResponse(data);
  },
  createTenantUsuario: async (dto) => {
    const { data } = await apiClient.post(API_ROUTES.USUARIOS, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },
  updateTenantUsuarioById: async (id, dto) => {
    const { data } = await apiClient.put(`${API_ROUTES.USUARIOS}/${id}`, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },
  deleteTenantUsuarioById: async (id) => {
    await apiClient.delete(`${API_ROUTES.USUARIOS}/${id}`);
  },
});

export default AxiosTenantUsuarioRepository;
