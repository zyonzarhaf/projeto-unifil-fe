import type {
  TarefaConsulta,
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
  projetoTitulo: tarefa.projetoTitulo,
  statusDescricao: tarefa.statusDescricao,
  etapaDescricao: tarefa.etapaDescricao,
  usuarioNome: tarefa.usuarioNome,
});

export const listarTarefas =
  ({ tarefaRepository }: Dependencias) =>
  async (consulta?: TarefaConsulta, options?: { signal?: AbortSignal }) => {
    const resposta = await tarefaRepository.findTarefas(consulta, options);

    return { ...resposta, items: resposta.items.map(toTarefaOutputDto) };
  };
