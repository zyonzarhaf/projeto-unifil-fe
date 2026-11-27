import type { ProjetoRepository } from "@/core/application-services/types";

type Dependencias = { projetoRepository: ProjetoRepository };

export const excluirProjeto =
  ({ projetoRepository }: Dependencias) =>
  async (id: number) => {
    await projetoRepository.deleteProjetoById(id);
  };
