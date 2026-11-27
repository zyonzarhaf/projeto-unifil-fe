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

export const atualizarEtapa =
  ({ etapaRepository }: Dependencias) =>
  async (id: number, dto: EtapaInputDto) => {
    await etapaRepository.updateEtapaById(id, toEtapa(dto));
  };
