import type { Metodologia } from "@/domain-model";

import EtapaMapper from "./EtapaMapper";
import type { MetodologiaCreationDto } from "./MetodologiaCreationDto";
import type { MetodologiaCreationForm } from "./MetodologiaCreationForm";
import type { MetodologiaResponseDto } from "./MetodologiaResponseDto";

const MetodologiaMapper = {
  toMetodologia: (dto: MetodologiaResponseDto): Metodologia => ({
    id: dto.id,
    descricao: dto.descricao,
    ...(dto.etapas && { etapas: EtapaMapper.toEtapaCollection(dto.etapas) }),
  }),
  toMetodologiaCollection: (dtos: MetodologiaResponseDto[]): Metodologia[] =>
    dtos.map(MetodologiaMapper.toMetodologia),

  toMetodologiaCreationDto: (form: MetodologiaCreationForm): MetodologiaCreationDto => ({
    descricao: form.descricao,
  }),
};

export default MetodologiaMapper;
