import type {
  UsuarioConsulta,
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

export const listarUsuarios =
  ({ usuarioRepository }: Dependencias) =>
  async (consulta?: UsuarioConsulta, options?: { signal?: AbortSignal }) => {
    const resposta = await usuarioRepository.findUsuarios(consulta, options);

    return { ...resposta, items: resposta.items.map(toUsuarioOutputDto) };
  };
