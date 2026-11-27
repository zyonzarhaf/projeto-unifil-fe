import type {
  EtapaInputDto,
  EtapaRepository,
} from "@/core/application-services/types";
import type { Etapa } from "@/core/domain-model/types";

type Dependencias = { etapaRepository: EtapaRepository };

const toEtapa = (dto: EtapaInputDto): Omit<Etapa, "id"> => {
  const { metodologiaId } = dto;

  if (metodologiaId === null) throw new Error("Metodologia é obrigatória");

  return {
    descricao: dto.descricao,
    ordem: dto.ordem,
    duracao: dto.duracao,
    metodologiaId,
    metodologiaDescricao: null,
  };
};

export const criarEtapa =
  ({ etapaRepository }: Dependencias) =>
  async (dto: EtapaInputDto) => {
    await etapaRepository.createEtapa(toEtapa(dto));
  };
