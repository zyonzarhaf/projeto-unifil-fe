import { apiClient } from './api-client';
import * as ProjetoAdapter from './ProjetoAdapter';

const AxiosProjetoRepository = () => {
  return {
    createProjeto: async (projeto) => {
      try {
        const dto = ProjetoAdapter.toDto(projeto);
        const { data } = await apiClient.post(import.meta.env.VITE_API_PROJETOS, dto);
        return ProjetoAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao criar projeto: ${error.message}`);
      }
    },

    deleteProjetoById: async (id) => {
      try {
        await apiClient.delete(`${import.meta.env.VITE_API_PROJETOS}/${id}`);
      } catch (error) {
        throw new Error(`Falha ao deletar projeto: ${error.message}`);
      }
    },

    findProjetos: async (params = {}) => {
      try {
        const { data } = await apiClient.get(import.meta.env.VITE_API_PROJETOS, { params });
        return {
          data: ProjetoAdapter.toDomainArray(data.data),
          metadata: data.meta
        };
      } catch (error) {
        throw new Error(`Falha ao buscar projetos: ${error.message}`);
      }
    },

    getProjetoById: async (id) => {
      try {
        const { data } = await apiClient.get(`${import.meta.env.VITE_API_PROJETOS}/${id}`);
        return ProjetoAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao buscar projeto: ${error.message}`);
      }
    },

    updateProjetoById: async (id, projeto) => {
      try {
        const dto = ProjetoAdapter.toDto(projeto);
        const { data } = await apiClient.put(`${import.meta.env.VITE_API_PROJETOS}/${id}`, dto);
        return ProjetoAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao atualizar projeto: ${error.message}`);
      }
    },
  };
};

export default AxiosProjetoRepository;
