import type { Tarefa } from "@/domain-model";
import type { CanonicalResponse } from "@/types";

export type TarefaRepository = {
  findTarefas: (params?: Record<string, unknown>, options?: { signal?: AbortSignal }) => Promise<CanonicalResponse<Tarefa>>;
  getTarefaById: (id: number) => Promise<CanonicalResponse<Tarefa>>;
  createTarefa: (dto: unknown) => Promise<CanonicalResponse<Tarefa>>;
  updateTarefaById: (id: number, dto: unknown) => Promise<CanonicalResponse<Tarefa>>;
  deleteTarefaById: (id: number) => Promise<void>;
};
