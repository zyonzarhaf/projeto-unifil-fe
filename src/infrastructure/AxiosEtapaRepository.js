import { apiClient } from './api-client';
import * as EtapaAdapter from './EtapaAdapter';

export class AxiosEtapaRepository {
  async createEtapa(etapa) {
    const response = await apiClient.post(import.meta.env.VITE_API_ETAPAS, EtapaAdapter.toDto(etapa));
    return EtapaAdapter.toDomain(response.data.data);
  }

  async deleteEtapaById(id) {
    await apiClient.delete(`${import.meta.env.VITE_API_ETAPAS}/${id}`);
  }

  async findEtapas(params) {
    const response = await apiClient.get(import.meta.env.VITE_API_ETAPAS, { params });
    return EtapaAdapter.toDomainArray(response.data.data);
  }

  async getEtapaById(id) {
    const response = await apiClient.get(`${import.meta.env.VITE_API_ETAPAS}/${id}`);
    return EtapaAdapter.toDomain(response.data.data);
  }

  async updateEtapaById(id, etapa) {
    const response = await apiClient.put(`${import.meta.env.VITE_API_ETAPAS}/${id}`, EtapaAdapter.toDto(etapa));
    return EtapaAdapter.toDomain(response.data.data);
  }
}
