import type { Status } from "@/domain-model";

import type { StatusCreationDto } from "./StatusCreationDto";
import type { StatusCreationForm } from "./StatusCreationForm";
import type { StatusResponseDto } from "./StatusResponseDto";

const StatusMapper = {
  toStatus: (dto: StatusResponseDto): Status => ({
    id: dto.id,
    descricao: dto.descricao,
  }),
  toStatusCollection: (dtos: StatusResponseDto[]): Status[] =>
    dtos.map(StatusMapper.toStatus),

  toStatusCreationDto: (form: StatusCreationForm): StatusCreationDto => ({
    descricao: form.descricao,
  }),
};

export default StatusMapper;
