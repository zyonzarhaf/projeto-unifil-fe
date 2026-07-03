import type { Papel } from "@/domain-model";

import type { PapelCreationDto } from "./PapelCreationDto";
import type { PapelCreationForm } from "./PapelCreationForm";
import type { PapelResponseDto } from "./PapelResponseDto";

const PapelMapper = {
  toPapel: (dto: PapelResponseDto): Papel => ({
    id: dto.id,
    descricao: dto.descricao,
  }),
  toPapelCollection: (dtos: PapelResponseDto[]): Papel[] =>
    dtos.map(PapelMapper.toPapel),

  toPapelCreationDto: (form: PapelCreationForm): PapelCreationDto => ({
    projeto_id: form.projetoId,
    descricao: form.descricao,
  }),
};

export default PapelMapper;
