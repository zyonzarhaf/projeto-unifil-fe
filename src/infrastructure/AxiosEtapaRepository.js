import { apiClient } from './api-client';
import * as EtapaAdapter from './EtapaAdapter';

const AxiosEtapaRepository = () => {
  return {
    createEtapa: async (etapa) => {
      try {
        const dto = EtapaAdapter.toDto(etapa);
        const { data } = await apiClient.post(import.meta.env.VITE_API_ETAPAS, dto);
        return EtapaAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao criar etapa: ${error.message}`);
      }
    },

    deleteEtapaById: async (id) => {
      try {
        await apiClient.delete(`${import.meta.env.VITE_API_ETAPAS}/${id}`);
      } catch (error) {
        throw new Error(`Falha ao deletar etapa: ${error.message}`);
      }
    },

    findEtapas: async (params = {}) => {
      try {
        const { data } = await apiClient.get(import.meta.env.VITE_API_ETAPAS, { params });
        return {
          data: EtapaAdapter.toDomainArray(data.data),
          metadata: data.meta
        };
      } catch (error) {
        throw new Error(`Falha ao buscar etapas: ${error.message}`);
      }
    },

    getEtapaById: async (id) => {
      try {
        const { data } = await apiClient.get(`${import.meta.env.VITE_API_ETAPAS}/${id}`);
        return EtapaAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao buscar etapa: ${error.message}`);
      }
    },

    updateEtapaById: async (id, etapa) => {
      try {
        const dto = EtapaAdapter.toDto(etapa);
        const { data } = await apiClient.put(`${import.meta.env.VITE_API_ETAPAS}/${id}`, dto);
        return EtapaAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao atualizar etapa: ${error.message}`);
      }
    },
  };
};

export default AxiosEtapaRepository;
