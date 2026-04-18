import type { ProjetoUsuarioRepository } from "@/application-services/ProjetoUsuarioRepository";
import type { TenantUsuario } from "@/application-services/TenantUsuarioRepository";
import { API_ROUTES } from "@/config/api-routes";
import { apiClient } from "@/infrastructure";
import type { ApiResponseTransformer } from "@/types";

const AxiosProjetoUsuarioRepository = (
  apiResponseTransformer: ApiResponseTransformer<TenantUsuario>
): ProjetoUsuarioRepository => ({
  findProjetoUsuarios: async (projetoId) => {
    const { data } = await apiClient.get(`${API_ROUTES.PROJETOS}/${projetoId}/usuarios`);
    return apiResponseTransformer.transformApiResponse(data);
  },
  addProjetoUsuario: async (projetoId, usuarioId) => {
    const { data } = await apiClient.post(`${API_ROUTES.PROJETOS}/${projetoId}/usuarios`, { usuario_id: usuarioId });
    return apiResponseTransformer.transformApiResponse(data);
  },
  removeProjetoUsuario: async (projetoId, usuarioId) => {
    await apiClient.delete(`${API_ROUTES.PROJETOS}/${projetoId}/usuarios/${usuarioId}`);
  },
});

export default AxiosProjetoUsuarioRepository;
