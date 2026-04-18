import type { PapelRepository } from "./PapelRepository";

type Dependencies = { papelRepository: PapelRepository };

export type PapelService = {
  findPapeis: PapelRepository["findPapeis"];
  getPapelById: PapelRepository["getPapelById"];
  createPapel: PapelRepository["createPapel"];
  updatePapelById: PapelRepository["updatePapelById"];
  deletePapelById: PapelRepository["deletePapelById"];
};

const PapelServiceFactory = ({ papelRepository }: Dependencies): PapelService => ({
  ...papelRepository,
});

export default PapelServiceFactory;
