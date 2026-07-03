import type { Comentario } from "@/domain-model";
import type { ComentarioCreationDto } from "@/infrastructure";
import type { CanonicalResponse } from "@/types";

export type ComentarioRepository = {
  findComentarios: (params?: Record<string, unknown>, options?: { signal?: AbortSignal }) => Promise<CanonicalResponse<Comentario>>;
  getComentarioById: (id: number) => Promise<CanonicalResponse<Comentario>>;
  createComentario: (dto: ComentarioCreationDto) => Promise<CanonicalResponse<Comentario>>;
  updateComentarioById: (id: number, dto: Partial<ComentarioCreationDto>) => Promise<CanonicalResponse<Comentario>>;
  deleteComentarioById: (id: number) => Promise<void>;
};
