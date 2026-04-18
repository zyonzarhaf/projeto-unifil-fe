import type { Etapa } from "@/domain-model";

import type { EtapaCreationDto } from "./EtapaCreationDto";
import type { EtapaCreationForm } from "./EtapaCreationForm";
import type { EtapaResponseDto } from "./EtapaResponseDto";
import MetodologiaMapper from "./MetodologiaMapper";

const EtapaMapper = {
  toEtapa: (dto: EtapaResponseDto): Etapa => ({
    id: dto.id,
    descricao: dto.descricao,
    metodologiaId: dto.metodologia_id,
    duracao: dto.duracao,
    dataInicio: dto.data_inicio,
    dataFim: dto.data_fim,
    ordem: dto.ordem,
    ...(dto.metodologia && { metodologia: MetodologiaMapper.toMetodologia(dto.metodologia) }),
  }),
  toEtapaCollection: (dtos: EtapaResponseDto[]): Etapa[] =>
    dtos.map(EtapaMapper.toEtapa),

  toEtapaCreationDto: (form: EtapaCreationForm): EtapaCreationDto => ({
    descricao: form.descricao,
    metodologia_id: form.metodologiaId,
    duracao: form.duracao,
    ordem: form.ordem,
  }),
};

export default EtapaMapper;
