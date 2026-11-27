import type { StatusRepository } from "@/core/application-services/types";

type Dependencias = { statusRepository: StatusRepository };

export const excluirStatus =
  ({ statusRepository }: Dependencias) =>
  async (id: number) => {
    await statusRepository.deleteStatusById(id);
  };
