import type { Me } from "../domain-model";

import type { MeResponseDto } from "./MeResponseDto";

const MeMapper = {
  toMe: (dto: MeResponseDto): Me => ({
    organizacaoId: dto.organizacao_id,
    organizacaoNome: dto.organizacao_nome,
    projetoId: dto.projeto_id,
    projetoTitulo: dto.projeto_titulo,
    usuarioEmail: dto.usuario_email,
    usuarioId: dto.usuario_id,
    usuarioNome: dto.usuario_nome,
    usuarioSobrenome: dto.usuario_sobrenome,
    usuarioUsuario: dto.usuario_usuario,
    usuarioPapel: dto.usuario_papel,
    usuarioPermissoes: dto.usuario_permissoes,
  }),

  toMeCollection: (dtos: MeResponseDto[]): Me[] =>
    dtos.map((dto) => MeMapper.toMe(dto)),
};

export default MeMapper;
