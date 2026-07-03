import type { Usuario } from "../domain-model";

import type { UsuarioCreationDto } from "./UsuarioCreationDto";
import type { UsuarioCreationForm } from "./UsuarioCreationForm";
import type { UsuarioResponseDto } from "./UsuarioResponseDto";

const UsuarioMapper = {
  toUsuario: (dto: UsuarioResponseDto): Usuario => ({
    id: dto.id,
    nome: dto.nome,
    sobrenome: dto.sobrenome,
    usuario: dto.usuario,
    email: dto.email,
    role: dto.role,
    ...(dto.organizacoes && { organizacoes: dto.organizacoes }),
  }),

  toUsuarioCollection: (dtos: UsuarioResponseDto[]): Usuario[] =>
    dtos.map((dto) => UsuarioMapper.toUsuario(dto)),

  toUsuarioCreationDto: (form: UsuarioCreationForm): UsuarioCreationDto => ({
    email: form.email,
    nome: form.nome,
    sobrenome: form.sobrenome,
    usuario: form.usuario || null,
    ...(form.senha && {
      password: form.senha,
      password_confirmation: form.confirmacaoDaSenha,
    }),
    ...(form.organizacaoIds && { organizacao_ids: form.organizacaoIds }),
    ...(form.role != null && { role: form.role }),
  }),
};

export default UsuarioMapper;
