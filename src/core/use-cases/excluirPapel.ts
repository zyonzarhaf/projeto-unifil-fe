import type { PapelRepository } from "@/core/application-services/types";

type Dependencias = { papelRepository: PapelRepository };

export const excluirPapel =
  ({ papelRepository }: Dependencias) =>
  async (id: number) => {
    await papelRepository.deletePapelById(id);
  };
