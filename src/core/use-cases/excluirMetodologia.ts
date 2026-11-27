import type { MetodologiaRepository } from "@/core/application-services/types";

type Dependencias = { metodologiaRepository: MetodologiaRepository };

export const excluirMetodologia =
  ({ metodologiaRepository }: Dependencias) =>
  async (id: number) => {
    await metodologiaRepository.deleteMetodologiaById(id);
  };
