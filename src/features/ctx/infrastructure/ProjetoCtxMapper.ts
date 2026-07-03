import type { ProjetoCtx } from "../domain-model";

import type { ProjetoCtxResponseDto } from "./ProjetoCtxResponseDto";

const ProjetoCtxMapper = {
  toProjetoCtx: (dto: ProjetoCtxResponseDto): ProjetoCtx => ({
    id: dto.id,
    titulo: dto.titulo,
  }),

  toProjetoCtxCollection: (dtos: ProjetoCtxResponseDto[]): ProjetoCtx[] =>
    dtos.map((dto) => ProjetoCtxMapper.toProjetoCtx(dto)),
};

export default ProjetoCtxMapper;
