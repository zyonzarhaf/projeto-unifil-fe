import type { TenantUsuarioCreationDto } from "./TenantUsuarioCreationDto";
import type { TenantUsuarioCreationForm } from "./TenantUsuarioCreationForm";
import type { UsuarioResponseDto } from "./UsuarioResponseDto";

type Usuario = {
  id: number;
  nome: string | null;
  sobrenome: string | null;
  usuario: string | null;
  email: string | null;
};

const UsuarioMapper = {
  toUsuario: (dto: UsuarioResponseDto): Usuario => ({
    id: dto.id,
    nome: dto.nome,
    sobrenome: dto.sobrenome,
    usuario: dto.usuario,
    email: dto.email,
  }),
  toUsuarioCollection: (dtos: UsuarioResponseDto[]): Usuario[] =>
    dtos.map(UsuarioMapper.toUsuario),

  toTenantUsuarioCreationDto: (form: TenantUsuarioCreationForm): TenantUsuarioCreationDto => ({
    nome: form.nome,
    sobrenome: form.sobrenome,
    usuario: form.usuario,
    email: form.email,
    password: form.password,
    password_confirmation: form.password_confirmation,
  }),
};

export default UsuarioMapper;
