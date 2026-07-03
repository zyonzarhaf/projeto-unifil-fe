import type { Comentario } from "@/domain-model";

import type { ComentarioResponseDto } from "./ComentarioResponseDto";

const ComentarioMapper = {
  toComentario: (dto: ComentarioResponseDto): Comentario => ({
    id: dto.id,
    tarefaId: dto.tarefa_id,
    userId: dto.user_id,
    parentId: dto.parent_id,
    conteudo: dto.conteudo,
    deletedAt: dto.deleted_at,
    createdAt: dto.created_at,
    updatedAt: dto.updated_at,
    user: dto.user
      ? { id: dto.user.id, nome: dto.user.nome, sobrenome: dto.user.sobrenome, usuario: dto.user.usuario, email: dto.user.email }
      : null,
    replies: dto.replies
      ? ComentarioMapper.toComentarioCollection(dto.replies)
      : null,
  }),
  toComentarioCollection: (dtos: ComentarioResponseDto[]): Comentario[] =>
    dtos.map(ComentarioMapper.toComentario),
};

export default ComentarioMapper;
