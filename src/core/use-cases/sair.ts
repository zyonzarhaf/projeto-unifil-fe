import type {
  Autenticador,
  UsuarioAutenticadoOutputDto,
} from "@/core/application-services/types";
import type { UsuarioAutenticado } from "@/core/domain-model/types";

type Dependencias = { autenticador: Autenticador };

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

export const sair =
  ({ autenticador }: Dependencias) =>
  async () => {
    const usuario = await autenticador.sair();

    return usuario && toUsuarioAutenticadoOutputDto(usuario);
  };
