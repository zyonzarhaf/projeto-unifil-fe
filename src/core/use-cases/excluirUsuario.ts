import type { UsuarioRepository } from "@/core/application-services/types";

type Dependencias = { usuarioRepository: UsuarioRepository };

export const excluirUsuario =
  ({ usuarioRepository }: Dependencias) =>
  async (id: number) => {
    await usuarioRepository.deleteUsuarioById(id);
  };
