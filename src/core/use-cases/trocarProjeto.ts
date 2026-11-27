import type { SessaoRepository } from "@/core/application-services/types";

type Dependencias = { sessaoRepository: SessaoRepository };

export const trocarProjeto =
  ({ sessaoRepository }: Dependencias) =>
  async (projetoId: number) => {
    await sessaoRepository.updateProjetoById(projetoId);
  };
