import type {
  ComentarioInputDto,
  ComentarioRepository,
} from "@/core/application-services/types";
import type { Comentario } from "@/core/domain-model/types";

type Dependencias = { comentarioRepository: ComentarioRepository };

const toComentario = (
  dto: ComentarioInputDto
): Omit<
  Comentario,
  | "id"
  | "usuarioId"
  | "deletedAt"
  | "createdAt"
  | "updatedAt"
  | "tarefaTitulo"
  | "usuarioNome"
  | "usuarioEmail"
> & {
  conteudo: string;
} => ({
  tarefaId: dto.tarefaId,
  parentId: dto.parentId ?? null,
  conteudo: dto.conteudo,
});

export const criarComentario =
  ({ comentarioRepository }: Dependencias) =>
  async (dto: ComentarioInputDto) => {
    await comentarioRepository.createComentario(toComentario(dto));
  };
