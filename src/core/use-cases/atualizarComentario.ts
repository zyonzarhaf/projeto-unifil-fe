import type {
  ComentarioInputDto,
  ComentarioRepository,
} from "@/core/application-services/types";

type Dependencias = { comentarioRepository: ComentarioRepository };

// A edição só muda o conteúdo; o restante vem do comentário gravado
export const atualizarComentario =
  ({ comentarioRepository }: Dependencias) =>
  async (id: number, dto: Pick<ComentarioInputDto, "conteudo">) => {
    const {
      items: [comentario],
    } = await comentarioRepository.getComentarioById(id);

    if (!comentario) throw new Error("Comentário não encontrado");

    await comentarioRepository.updateComentarioById(id, {
      tarefaId: comentario.tarefaId,
      parentId: comentario.parentId,
      conteudo: dto.conteudo,
      tarefaTitulo: comentario.tarefaTitulo,
      usuarioNome: comentario.usuarioNome,
      usuarioEmail: comentario.usuarioEmail,
    });
  };
