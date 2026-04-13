import { apiClient } from './api-client';
import * as TarefaAdapter from './TarefaAdapter';

const AxiosTarefaRepository = () => {
  return {
    createTarefa: async (tarefa) => {
      try {
        const dto = TarefaAdapter.toDto(tarefa);
        const { data } = await apiClient.post(import.meta.env.VITE_API_TAREFAS, dto);
        return TarefaAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao criar tarefa: ${error.message}`);
      }
    },

    deleteTarefaById: async (id) => {
      try {
        await apiClient.delete(`${import.meta.env.VITE_API_TAREFAS}/${id}`);
      } catch (error) {
        throw new Error(`Falha ao deletar tarefa: ${error.message}`);
      }
    },

    findTarefas: async (params = {}) => {
      try {
        const { data } = await apiClient.get(import.meta.env.VITE_API_TAREFAS, { params });
        return {
          data: TarefaAdapter.toDomainArray(data.data),
          metadata: data.meta
        };
      } catch (error) {
        throw new Error(`Falha ao buscar tarefas: ${error.message}`);
      }
    },

    getTarefaById: async (id) => {
      try {
        const { data } = await apiClient.get(`${import.meta.env.VITE_API_TAREFAS}/${id}`);
        return TarefaAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao buscar tarefa: ${error.message}`);
      }
    },

    updateTarefaById: async (id, tarefa) => {
      try {
        const dto = TarefaAdapter.toDto(tarefa);
        const { data } = await apiClient.put(`${import.meta.env.VITE_API_TAREFAS}/${id}`, dto);
        return TarefaAdapter.toDomain(data);
      } catch (error) {
        throw new Error(`Falha ao atualizar tarefa: ${error.message}`);
      }
    },
  };
};

export default AxiosTarefaRepository;
