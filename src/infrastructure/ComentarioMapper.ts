import type { Comentario } from "@/domain-model";

import type { ComentarioResponseDto } from "./ComentarioResponseDto";

const ComentarioMapper = {
  toComentario: (dto: ComentarioResponseDto): Comentario => ({
    id: dto.id,
    tarefaId: dto.tarefa_id,
    usuarioId: dto.usuario_id,
    parentId: dto.parent_id,
    conteudo: dto.conteudo,
    deletedAt: dto.deleted_at,
    createdAt: dto.created_at,
    updatedAt: dto.updated_at,
    tarefaTitulo: dto.tarefa_titulo,
    usuarioNome: dto.usuario_nome,
    usuarioEmail: dto.usuario_email,
  }),

  toComentarioCollection: (dtos: ComentarioResponseDto[]): Comentario[] =>
    dtos.map(ComentarioMapper.toComentario),
};

export default ComentarioMapper;
