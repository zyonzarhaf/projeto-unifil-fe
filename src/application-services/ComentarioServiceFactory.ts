import type { ComentarioRepository } from "./ComentarioRepository";

type Dependencies = { comentarioRepository: ComentarioRepository };

export type ComentarioService = {
  findComentarios: ComentarioRepository["findComentarios"];
  getComentarioById: ComentarioRepository["getComentarioById"];
  createComentario: ComentarioRepository["createComentario"];
  updateComentarioById: ComentarioRepository["updateComentarioById"];
  deleteComentarioById: ComentarioRepository["deleteComentarioById"];
};

const ComentarioServiceFactory = ({ comentarioRepository }: Dependencies): ComentarioService => ({
  ...comentarioRepository,
});

export default ComentarioServiceFactory;
