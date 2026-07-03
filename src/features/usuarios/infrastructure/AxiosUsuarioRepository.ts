import { API_ROUTES } from "@/config/api-routes";
import { apiClient } from "@/infrastructure";
import type { ApiResponseTransformer } from "@/types";

import type { UsuarioRepository } from "../application-services";
import type { Usuario } from "../domain-model";

const AxiosUsuarioRepository = (
  apiResponseTransformer: ApiResponseTransformer<Usuario>
): UsuarioRepository => ({
  createUsuario: async (dto) => {
    const { data } = await apiClient.post(API_ROUTES.USUARIOS, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },

  deleteUsuarioById: async (id) => {
    await apiClient.delete(`${API_ROUTES.USUARIOS}/${id}`);
  },

  findUsuarios: async (params = {}, options) => {
    const { data } = await apiClient.get(API_ROUTES.USUARIOS, {
      params,
      ...(options?.signal && { signal: options.signal }),
    });
    return apiResponseTransformer.transformApiResponse(data);
  },

  getUsuarioById: async (id) => {
    const { data } = await apiClient.get(`${API_ROUTES.USUARIOS}/${id}`);
    return apiResponseTransformer.transformApiResponse(data);
  },

  updateUsuarioById: async (id, dto) => {
    const { data } = await apiClient.put(`${API_ROUTES.USUARIOS}/${id}`, dto);
    return apiResponseTransformer.transformApiResponse(data);
  },
});

export default AxiosUsuarioRepository;
