import type { Tenant } from "../domain-model";

import type { TenantResponseDto } from "./TenantResponseDto";

const TenantMapper = {
  toTenant: (dto: TenantResponseDto): Tenant => ({
    id: dto.id,
    nome: dto.nome,
    email: dto.email ?? null,
  }),

  toTenantCollection: (dtos: TenantResponseDto[]): Tenant[] =>
    dtos.map((dto) => TenantMapper.toTenant(dto)),
};

export default TenantMapper;
