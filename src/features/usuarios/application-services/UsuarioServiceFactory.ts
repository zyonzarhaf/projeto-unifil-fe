import type { UsuarioRepository } from "./UsuarioRepository";

type Dependencies = {
  usuarioRepository: UsuarioRepository;
};

export type UsuarioService = {
  createUsuario: UsuarioRepository["createUsuario"];
  deleteUsuarioById: UsuarioRepository["deleteUsuarioById"];
  findUsuarios: UsuarioRepository["findUsuarios"];
  getUsuarioById: UsuarioRepository["getUsuarioById"];
  updateUsuarioById: UsuarioRepository["updateUsuarioById"];
};

const UsuarioServiceFactory = ({
  usuarioRepository,
}: Dependencies): UsuarioService => ({
  ...usuarioRepository,
});

export default UsuarioServiceFactory;
