import type {
  MetodologiaInputDto,
  MetodologiaRepository,
} from "@/core/application-services/types";
import type { Metodologia } from "@/core/domain-model/types";

type Dependencias = { metodologiaRepository: MetodologiaRepository };

const toMetodologia = (
  dto: MetodologiaInputDto
): Omit<Metodologia, "id" | "etapasCount" | "etapasDescricoes"> => ({
  descricao: dto.descricao,
});

export const criarMetodologia =
  ({ metodologiaRepository }: Dependencias) =>
  async (dto: MetodologiaInputDto) => {
    await metodologiaRepository.createMetodologia(toMetodologia(dto));
  };
