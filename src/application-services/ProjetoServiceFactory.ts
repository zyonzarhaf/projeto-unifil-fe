import type { ProjetoRepository } from "./ProjetoRepository";

type Dependencies = { projetoRepository: ProjetoRepository };

export type ProjetoService = {
  findProjetos: ProjetoRepository["findProjetos"];
  getProjetoById: ProjetoRepository["getProjetoById"];
  createProjeto: ProjetoRepository["createProjeto"];
  updateProjetoById: ProjetoRepository["updateProjetoById"];
  deleteProjetoById: ProjetoRepository["deleteProjetoById"];
};

const ProjetoServiceFactory = ({ projetoRepository }: Dependencies): ProjetoService => ({
  ...projetoRepository,
});

export default ProjetoServiceFactory;
