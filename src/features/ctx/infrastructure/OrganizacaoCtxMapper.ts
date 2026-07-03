import type { OrganizacaoCtx } from "../domain-model";

import type { OrganizacaoCtxResponseDto } from "./OrganizacaoCtxResponseDto";

const OrganizacaoCtxMapper = {
  toOrganizacaoCtx: (dto: OrganizacaoCtxResponseDto): OrganizacaoCtx => ({
    id: dto.id,
    nome: dto.nome,
    role: dto.role,
  }),

  toOrganizacaoCtxCollection: (dtos: OrganizacaoCtxResponseDto[]): OrganizacaoCtx[] =>
    dtos.map((dto) => OrganizacaoCtxMapper.toOrganizacaoCtx(dto)),
};

export default OrganizacaoCtxMapper;
