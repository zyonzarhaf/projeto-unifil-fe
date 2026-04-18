import type { TarefaRepository } from "./TarefaRepository";

type Dependencies = { tarefaRepository: TarefaRepository };

export type TarefaService = {
  findTarefas: TarefaRepository["findTarefas"];
  getTarefaById: TarefaRepository["getTarefaById"];
  createTarefa: TarefaRepository["createTarefa"];
  updateTarefaById: TarefaRepository["updateTarefaById"];
  deleteTarefaById: TarefaRepository["deleteTarefaById"];
};

const TarefaServiceFactory = ({ tarefaRepository }: Dependencies): TarefaService => ({
  ...tarefaRepository,
});

export default TarefaServiceFactory;
