import { apiClient } from './api-client';
import * as PapelAdapter from './PapelAdapter';

export class AxiosPapelRepository {
  async findPapeis(params) {
    const response = await apiClient.get(import.meta.env.VITE_API_PAPEIS, { params });
    return PapelAdapter.toDomainArray(response.data.data);
  }

  async getPapelById(id) {
    const response = await apiClient.get(`${import.meta.env.VITE_API_PAPEIS}/${id}`);
    return PapelAdapter.toDomain(response.data.data);
  }
}
