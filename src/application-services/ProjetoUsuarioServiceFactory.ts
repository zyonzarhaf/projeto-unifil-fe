import type { ProjetoUsuarioRepository } from "./ProjetoUsuarioRepository";

type Dependencies = { projetoUsuarioRepository: ProjetoUsuarioRepository };

export type ProjetoUsuarioService = {
  findProjetoUsuarios: ProjetoUsuarioRepository["findProjetoUsuarios"];
  addProjetoUsuario: ProjetoUsuarioRepository["addProjetoUsuario"];
  removeProjetoUsuario: ProjetoUsuarioRepository["removeProjetoUsuario"];
};

const ProjetoUsuarioServiceFactory = ({ projetoUsuarioRepository }: Dependencies): ProjetoUsuarioService => ({
  ...projetoUsuarioRepository,
});

export default ProjetoUsuarioServiceFactory;
