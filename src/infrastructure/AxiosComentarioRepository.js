import { apiClient } from './api-client';
import * as ComentarioAdapter from './ComentarioAdapter';

export class AxiosComentarioRepository {
  async createComentario(comentario) {
    const response = await apiClient.post(import.meta.env.VITE_API_COMENTARIOS, ComentarioAdapter.toDto(comentario));
    return ComentarioAdapter.toDomain(response.data.data);
  }

  async deleteComentarioById(id) {
    await apiClient.delete(`${import.meta.env.VITE_API_COMENTARIOS}/${id}`);
  }

  async findComentarios(params) {
    const response = await apiClient.get(import.meta.env.VITE_API_COMENTARIOS, { params });
    return ComentarioAdapter.toDomainArray(response.data.data);
  }

  async getComentarioById(id) {
    const response = await apiClient.get(`${import.meta.env.VITE_API_COMENTARIOS}/${id}`);
    return ComentarioAdapter.toDomain(response.data.data);
  }

  async updateComentarioById(id, comentario) {
    const response = await apiClient.put(`${import.meta.env.VITE_API_COMENTARIOS}/${id}`, ComentarioAdapter.toDto(comentario));
    return ComentarioAdapter.toDomain(response.data.data);
  }
}
