import type { MetodologiaRepository } from "./MetodologiaRepository";

type Dependencies = { metodologiaRepository: MetodologiaRepository };

export type MetodologiaService = {
  findMetodologias: MetodologiaRepository["findMetodologias"];
  getMetodologiaById: MetodologiaRepository["getMetodologiaById"];
  createMetodologia: MetodologiaRepository["createMetodologia"];
  updateMetodologiaById: MetodologiaRepository["updateMetodologiaById"];
  deleteMetodologiaById: MetodologiaRepository["deleteMetodologiaById"];
};

const MetodologiaServiceFactory = ({ metodologiaRepository }: Dependencies): MetodologiaService => ({
  ...metodologiaRepository,
});

export default MetodologiaServiceFactory;
