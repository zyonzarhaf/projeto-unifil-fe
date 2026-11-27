import type {
  TarefaOutputDto,
  TarefaRepository,
} from "@/core/application-services/types";
import type { Tarefa } from "@/core/domain-model/types";

type Dependencias = { tarefaRepository: TarefaRepository };

const toTarefaOutputDto = (tarefa: Tarefa): TarefaOutputDto => ({
  id: tarefa.id,
  projetoId: tarefa.projetoId,
  statusId: tarefa.statusId,
  usuarioId: tarefa.usuarioId,
  etapaId: tarefa.etapaId,
  titulo: tarefa.titulo,
  descricao: tarefa.descricao,
  dataInicio: tarefa.dataInicio,
  dataFim: tarefa.dataFim,
  prioridade: tarefa.prioridade,
  horasGastas: tarefa.horasGastas,
  projetoTitulo: tarefa.projetoTitulo,
  statusDescricao: tarefa.statusDescricao,
  etapaDescricao: tarefa.etapaDescricao,
  usuarioNome: tarefa.usuarioNome,
});

export const obterTarefa =
  ({ tarefaRepository }: Dependencias) =>
  async (id: number) => {
    const resposta = await tarefaRepository.getTarefaById(id);

    return { ...resposta, items: resposta.items.map(toTarefaOutputDto) };
  };
