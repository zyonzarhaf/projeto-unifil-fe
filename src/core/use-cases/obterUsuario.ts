import type {
  UsuarioOutputDto,
  UsuarioRepository,
} from "@/core/application-services/types";
import type { Usuario } from "@/core/domain-model/types";

type Dependencias = { usuarioRepository: UsuarioRepository };

const toUsuarioOutputDto = (usuario: Usuario): UsuarioOutputDto => ({
  id: usuario.id,
  nome: usuario.nome,
  sobrenome: usuario.sobrenome,
  usuario: usuario.usuario,
  email: usuario.email,
  organizacoesPapeis: (usuario.organizacoesPapeis ?? []).map(
    (organizacaoPapel) => ({
      organizacaoId: organizacaoPapel.organizacaoId,
      organizacaoNome: organizacaoPapel.organizacaoNome,
      papel: organizacaoPapel.papel,
    })
  ),
});

export const obterUsuario =
  ({ usuarioRepository }: Dependencias) =>
  async (id: number) => {
    const resposta = await usuarioRepository.getUsuarioById(id);

    return { ...resposta, items: resposta.items.map(toUsuarioOutputDto) };
  };
