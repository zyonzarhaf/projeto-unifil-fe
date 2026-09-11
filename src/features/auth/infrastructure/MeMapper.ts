import type { Me } from "../domain-model";

import { decompressClaim } from "./decompress-claim";
import type { JwtClaims } from "./JwtClaims";

const MeMapper = {
  toMe: (claims: JwtClaims): Me => ({
    organizacaoId: claims.organizacao_id,
    organizacaoNome: claims.organizacao_nome,
    projetoId: claims.projeto_id,
    projetoTitulo: claims.projeto_titulo,
    usuarioEmail: claims.usuario_email,
    usuarioId: Number(claims.sub),
    usuarioNome: claims.usuario_nome,
    usuarioSobrenome: claims.usuario_sobrenome,
    usuarioUsuario: claims.usuario_usuario,
    usuarioPapel: claims.usuario_papel,
    usuarioPermissoes: decompressClaim(claims.permissions),
  }),
};

export default MeMapper;
