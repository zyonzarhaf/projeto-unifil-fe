import type { Etapa } from "@/domain-model";

import type { EtapaCreationDto } from "./EtapaCreationDto";
import type { EtapaCreationForm } from "./EtapaCreationForm";
import type { EtapaResponseDto } from "./EtapaResponseDto";

const EtapaMapper = {
  toEtapa: (dto: EtapaResponseDto): Etapa => ({
    id: dto.id,
    descricao: dto.descricao,
    metodologiaId: dto.metodologia_id,
    metodologiaDescricao: dto.metodologia_descricao,
    ordem: dto.ordem,
    duracao: dto.duracao,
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
