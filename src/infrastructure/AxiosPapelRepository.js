import { apiClient } from './api-client';
import * as PapelAdapter from './PapelAdapter';

const AxiosPapelRepository = () => {
  return {
    findPapeis: async (params = {}) => {
      try {
        const { data } = await apiClient.get(import.meta.env.VITE_API_PAPEIS, { params });
        return {
          data: PapelAdapter.toDomainArray(data.data),
          metadata: data.meta
        };
      } catch (error) {
        throw new Error(`Falha ao buscar papéis: ${error.message}`);
      }
    },

    getPapelById: async (id) => {
      try {
        const { data } = await apiClient.get(`${import.meta.env.VITE_API_PAPEIS}/${id}`);
        return PapelAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao buscar papel: ${error.message}`);
      }
    },
  };
};

export default AxiosPapelRepository;
