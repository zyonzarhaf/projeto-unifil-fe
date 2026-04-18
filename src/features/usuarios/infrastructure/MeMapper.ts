import type { Me } from "../domain-model";

import type { MeResponseDto } from "./MeResponseDto";

const MeMapper = {
  toMe: (dto: MeResponseDto): Me => ({
    usuario: dto.usuario,
    tenant: dto.tenant ?? null,
  }),

  toMeCollection: (dtos: MeResponseDto[]): Me[] =>
    dtos.map((dto) => MeMapper.toMe(dto)),
};

export default MeMapper;
