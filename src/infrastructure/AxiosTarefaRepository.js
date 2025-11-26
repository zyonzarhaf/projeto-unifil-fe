import { apiClient } from './api-client';
import * as TarefaAdapter from './TarefaAdapter';

export class AxiosTarefaRepository {
  async createTarefa(tarefa) {
    const response = await apiClient.post(import.meta.env.VITE_API_TAREFAS, TarefaAdapter.toDto(tarefa));
    return TarefaAdapter.toDomain(response.data.data);
  }

  async deleteTarefaById(id) {
    await apiClient.delete(`${import.meta.env.VITE_API_TAREFAS}/${id}`);
  }

  async findTarefas(params) {
    const response = await apiClient.get(import.meta.env.VITE_API_TAREFAS, { params });
    return TarefaAdapter.toDomainArray(response.data.data);
  }

  async getTarefaById(id) {
    const response = await apiClient.get(`${import.meta.env.VITE_API_TAREFAS}/${id}`);
    return TarefaAdapter.toDomain(response.data.data);
  }

  async updateTarefaById(id, tarefa) {
    const response = await apiClient.put(`${import.meta.env.VITE_API_TAREFAS}/${id}`, TarefaAdapter.toDto(tarefa));
    return TarefaAdapter.toDomain(response.data.data);
  }
}
