import type { EtapaRepository } from "@/core/application-services/types";

type Dependencias = { etapaRepository: EtapaRepository };

export const excluirEtapa =
  ({ etapaRepository }: Dependencias) =>
  async (id: number) => {
    await etapaRepository.deleteEtapaById(id);
  };
