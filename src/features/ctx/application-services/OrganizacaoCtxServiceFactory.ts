import type { OrganizacaoCtxRepository } from "./OrganizacaoCtxRepository";

type Dependencies = {
  organizacaoCtxRepository: OrganizacaoCtxRepository;
};

export type OrganizacaoCtxService = {
  findOrganizacoesCtx: OrganizacaoCtxRepository["findOrganizacoesCtx"];
  switchOrganizacaoCtx: OrganizacaoCtxRepository["switchOrganizacaoCtx"];
};

const OrganizacaoCtxServiceFactory = ({
  organizacaoCtxRepository,
}: Dependencies): OrganizacaoCtxService => ({
  ...organizacaoCtxRepository,
});

export default OrganizacaoCtxServiceFactory;
