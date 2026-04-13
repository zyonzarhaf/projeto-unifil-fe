import { apiClient } from './api-client';
import * as MetodologiaAdapter from './MetodologiaAdapter';

const AxiosMetodologiaRepository = () => {
  return {
    createMetodologia: async (metodologia) => {
      try {
        const dto = MetodologiaAdapter.toDto(metodologia);
        const { data } = await apiClient.post(import.meta.env.VITE_API_METODOLOGIAS, dto);
        return MetodologiaAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao criar metodologia: ${error.message}`);
      }
    },

    deleteMetodologiaById: async (id) => {
      try {
        await apiClient.delete(`${import.meta.env.VITE_API_METODOLOGIAS}/${id}`);
      } catch (error) {
        throw new Error(`Falha ao deletar metodologia: ${error.message}`);
      }
    },

    findMetodologias: async (params = {}) => {
      try {
        const { data } = await apiClient.get(import.meta.env.VITE_API_METODOLOGIAS, { params });
        return {
          data: MetodologiaAdapter.toDomainArray(data.data),
          metadata: data.meta
        };
      } catch (error) {
        throw new Error(`Falha ao buscar metodologias: ${error.message}`);
      }
    },

    getMetodologiaById: async (id) => {
      try {
        const { data } = await apiClient.get(`${import.meta.env.VITE_API_METODOLOGIAS}/${id}`);
        return MetodologiaAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao buscar metodologia: ${error.message}`);
      }
    },

    updateMetodologiaById: async (id, metodologia) => {
      try {
        const dto = MetodologiaAdapter.toDto(metodologia);
        const { data } = await apiClient.put(`${import.meta.env.VITE_API_METODOLOGIAS}/${id}`, dto);
        return MetodologiaAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao atualizar metodologia: ${error.message}`);
      }
    },
  };
};

export default AxiosMetodologiaRepository;
