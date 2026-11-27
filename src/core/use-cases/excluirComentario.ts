import type { ComentarioRepository } from "@/core/application-services/types";

type Dependencias = { comentarioRepository: ComentarioRepository };

export const excluirComentario =
  ({ comentarioRepository }: Dependencias) =>
  async (id: number) => {
    await comentarioRepository.deleteComentarioById(id);
  };
