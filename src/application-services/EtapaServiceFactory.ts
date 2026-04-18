import type { EtapaRepository } from "./EtapaRepository";

type Dependencies = { etapaRepository: EtapaRepository };

export type EtapaService = {
  findEtapas: EtapaRepository["findEtapas"];
  getEtapaById: EtapaRepository["getEtapaById"];
  createEtapa: EtapaRepository["createEtapa"];
  updateEtapaById: EtapaRepository["updateEtapaById"];
  deleteEtapaById: EtapaRepository["deleteEtapaById"];
};

const EtapaServiceFactory = ({ etapaRepository }: Dependencies): EtapaService => ({
  ...etapaRepository,
});

export default EtapaServiceFactory;
