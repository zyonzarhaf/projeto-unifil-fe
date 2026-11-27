import type {
  Autenticador,
  Credenciais,
  LoginInputDto,
  UsuarioAutenticadoOutputDto,
} from "@/core/application-services/types";
import type { UsuarioAutenticado } from "@/core/domain-model/types";

type Dependencias = { autenticador: Autenticador };

const toCredenciais = (dto: LoginInputDto): Credenciais => ({
  email: dto.email,
  senha: dto.senha,
});

const toUsuarioAutenticadoOutputDto = (
  usuario: UsuarioAutenticado
): UsuarioAutenticadoOutputDto => ({
  id: usuario.id,
  nome: usuario.nome,
  sobrenome: usuario.sobrenome,
  usuario: usuario.usuario,
  email: usuario.email,
  papel: usuario.papel,
  permissoes: usuario.permissoes,
  organizacaoId: usuario.organizacaoId,
  organizacaoNome: usuario.organizacaoNome,
  projetoId: usuario.projetoId,
  projetoTitulo: usuario.projetoTitulo,
});

export const entrar =
  ({ autenticador }: Dependencias) =>
  async (dto: LoginInputDto) => {
    const usuario = await autenticador.entrar(toCredenciais(dto));

    return usuario && toUsuarioAutenticadoOutputDto(usuario);
  };
