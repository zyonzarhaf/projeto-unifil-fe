import type { ProjetoCtxRepository } from "./ProjetoCtxRepository";

type Dependencies = {
  projetoCtxRepository: ProjetoCtxRepository;
};

export type ProjetoCtxService = {
  findProjetosCtx: ProjetoCtxRepository["findProjetosCtx"];
  switchProjetoCtx: ProjetoCtxRepository["switchProjetoCtx"];
};

const ProjetoCtxServiceFactory = ({
  projetoCtxRepository,
}: Dependencies): ProjetoCtxService => ({
  ...projetoCtxRepository,
});

export default ProjetoCtxServiceFactory;
