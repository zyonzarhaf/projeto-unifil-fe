import type { TarefaRepository } from "@/core/application-services/types";

type Dependencias = { tarefaRepository: TarefaRepository };

export const excluirTarefa =
  ({ tarefaRepository }: Dependencias) =>
  async (id: number) => {
    await tarefaRepository.deleteTarefaById(id);
  };
