import { apiClient } from './api-client';
import * as MetodologiaAdapter from './MetodologiaAdapter';

export class AxiosMetodologiaRepository {
  async findMetodologias(params) {
    const response = await apiClient.get(import.meta.env.VITE_API_METODOLOGIAS, { params });
    return MetodologiaAdapter.toDomainArray(response.data.data);
  }

  async getMetodologiaById(id) {
    const response = await apiClient.get(`${import.meta.env.VITE_API_METODOLOGIAS}/${id}`);
    return MetodologiaAdapter.toDomain(response.data.data);
  }
}
