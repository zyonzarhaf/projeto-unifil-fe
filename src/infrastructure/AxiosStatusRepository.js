import { apiClient } from './api-client';
import * as StatusAdapter from './StatusAdapter';

export class AxiosStatusRepository {
  async findStatus(params) {
    const response = await apiClient.get(import.meta.env.VITE_API_STATUS, { params });
    return StatusAdapter.toDomainArray(response.data.data);
  }

  async getStatusById(id) {
    const response = await apiClient.get(`${import.meta.env.VITE_API_STATUS}/${id}`);
    return StatusAdapter.toDomain(response.data.data);
  }
}
