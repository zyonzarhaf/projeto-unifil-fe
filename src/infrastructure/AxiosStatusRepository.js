import { apiClient } from './api-client';
import * as StatusAdapter from './StatusAdapter';

const AxiosStatusRepository = () => {
  return {
    createStatus: async (status) => {
      try {
        const dto = StatusAdapter.toDto(status);
        const { data } = await apiClient.post(import.meta.env.VITE_API_STATUS, dto);
        return StatusAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao criar status: ${error.message}`);
      }
    },

    deleteStatusById: async (id) => {
      try {
        await apiClient.delete(`${import.meta.env.VITE_API_STATUS}/${id}`);
      } catch (error) {
        throw new Error(`Falha ao deletar status: ${error.message}`);
      }
    },

    findStatus: async (params = {}) => {
      try {
        const { data } = await apiClient.get(import.meta.env.VITE_API_STATUS, { params });
        return {
          data: StatusAdapter.toDomainArray(data.data),
          metadata: data.meta
        };
      } catch (error) {
        throw new Error(`Falha ao buscar status: ${error.message}`);
      }
    },

    getStatusById: async (id) => {
      try {
        const { data } = await apiClient.get(`${import.meta.env.VITE_API_STATUS}/${id}`);
        return StatusAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao buscar status: ${error.message}`);
      }
    },

    updateStatusById: async (id, status) => {
      try {
        const dto = StatusAdapter.toDto(status);
        const { data } = await apiClient.put(`${import.meta.env.VITE_API_STATUS}/${id}`, dto);
        return StatusAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao atualizar status: ${error.message}`);
      }
    },
  };
};

export default AxiosStatusRepository;
