import type {
  ComentarioConsulta,
  ComentarioOutputDto,
  ComentarioRepository,
} from "@/core/application-services/types";
import type { Comentario } from "@/core/domain-model/types";

type Dependencias = { comentarioRepository: ComentarioRepository };

const toComentarioOutputDto = (
  comentario: Comentario
): ComentarioOutputDto => ({
  id: comentario.id,
  tarefaId: comentario.tarefaId,
  usuarioId: comentario.usuarioId,
  parentId: comentario.parentId,
  conteudo: comentario.conteudo,
  deletedAt: comentario.deletedAt,
  createdAt: comentario.createdAt,
  updatedAt: comentario.updatedAt,
  tarefaTitulo: comentario.tarefaTitulo,
  usuarioNome: comentario.usuarioNome,
  usuarioEmail: comentario.usuarioEmail,
});

export const listarComentarios =
  ({ comentarioRepository }: Dependencias) =>
  async (consulta?: ComentarioConsulta, options?: { signal?: AbortSignal }) => {
    const resposta = await comentarioRepository.findComentarios(
      consulta,
      options
    );

    return { ...resposta, items: resposta.items.map(toComentarioOutputDto) };
  };
