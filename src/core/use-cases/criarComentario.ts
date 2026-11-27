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
  "id" | "usuarioId" | "deletedAt" | "createdAt" | "updatedAt"
> & {
  conteudo: string;
} => ({
  tarefaId: dto.tarefaId,
  parentId: dto.parentId ?? null,
  conteudo: dto.conteudo,
  tarefaTitulo: null,
  usuarioNome: null,
  usuarioEmail: null,
});

export const criarComentario =
  ({ comentarioRepository }: Dependencias) =>
  async (dto: ComentarioInputDto) => {
    await comentarioRepository.createComentario(toComentario(dto));
  };
