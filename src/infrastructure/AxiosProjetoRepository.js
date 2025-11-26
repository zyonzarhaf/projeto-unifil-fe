import { apiClient } from './api-client';
import * as ProjetoAdapter from './ProjetoAdapter';

export class AxiosProjetoRepository {
  async createProjeto(projeto) {
    const response = await apiClient.post(import.meta.env.VITE_API_PROJETOS, ProjetoAdapter.toDto(projeto));
    return ProjetoAdapter.toDomain(response.data.data);
  }

  async deleteProjetoById(id) {
    await apiClient.delete(`${import.meta.env.VITE_API_PROJETOS}/${id}`);
  }

  async findProjetos(params) {
    const response = await apiClient.get(import.meta.env.VITE_API_PROJETOS, { params });
    return ProjetoAdapter.toDomainArray(response.data.data);
  }

  async getProjetoById(id) {
    const response = await apiClient.get(`${import.meta.env.VITE_API_PROJETOS}/${id}`);
    return ProjetoAdapter.toDomain(response.data.data);
  }

  async updateProjetoById(id, projeto) {
    const response = await apiClient.put(`${import.meta.env.VITE_API_PROJETOS}/${id}`, ProjetoAdapter.toDto(projeto));
    return ProjetoAdapter.toDomain(response.data.data);
  }
}
