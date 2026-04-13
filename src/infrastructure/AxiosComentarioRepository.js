import { apiClient } from './api-client';
import * as ComentarioAdapter from './ComentarioAdapter';

const AxiosComentarioRepository = () => {
  return {
    createComentario: async (comentario) => {
      try {
        const dto = ComentarioAdapter.toDto(comentario);
        const { data } = await apiClient.post(import.meta.env.VITE_API_COMENTARIOS, dto);
        return ComentarioAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao criar comentário: ${error.message}`);
      }
    },

    deleteComentarioById: async (id) => {
      try {
        await apiClient.delete(`${import.meta.env.VITE_API_COMENTARIOS}/${id}`);
      } catch (error) {
        throw new Error(`Falha ao deletar comentário: ${error.message}`);
      }
    },

    findComentarios: async (params = {}) => {
      try {
        const { data } = await apiClient.get(import.meta.env.VITE_API_COMENTARIOS, { params });
        return {
          data: ComentarioAdapter.toDomainArray(data.data),
          metadata: data.meta
        };
      } catch (error) {
        throw new Error(`Falha ao buscar comentários: ${error.message}`);
      }
    },

    getComentarioById: async (id) => {
      try {
        const { data } = await apiClient.get(`${import.meta.env.VITE_API_COMENTARIOS}/${id}`);
        return ComentarioAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao buscar comentário: ${error.message}`);
      }
    },

    updateComentarioById: async (id, comentario) => {
      try {
        const dto = ComentarioAdapter.toDto(comentario);
        const { data } = await apiClient.put(`${import.meta.env.VITE_API_COMENTARIOS}/${id}`, dto);
        return ComentarioAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao atualizar comentário: ${error.message}`);
      }
    },
  };
};

export default AxiosComentarioRepository;
