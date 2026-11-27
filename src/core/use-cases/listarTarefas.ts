import type {
  Ordenacao,
  OrdenacaoInputDto,
  TarefaCampoOrdenavel,
  TarefaConsulta,
  TarefaConsultaInputDto,
  TarefaFiltros,
  TarefaFiltrosInputDto,
  TarefaOutputDto,
  TarefaRepository,
} from "@/core/application-services/types";
import type { Tarefa } from "@/core/domain-model/types";

type Dependencias = { tarefaRepository: TarefaRepository };

const camposOrdenaveis: Record<TarefaCampoOrdenavel, true> = {
  id: true,
  titulo: true,
  dataInicio: true,
  dataFim: true,
  prioridade: true,
  horasGastas: true,
  etapa: true,
  status: true,
};

const isCampoOrdenavel = (campo: string): campo is TarefaCampoOrdenavel =>
  Object.hasOwn(camposOrdenaveis, campo);

const toOrdenacao = ({
  campo,
  decrescente,
}: OrdenacaoInputDto): Ordenacao<TarefaCampoOrdenavel> => {
  if (!isCampoOrdenavel(campo))
    throw new Error(`Não é possível ordenar tarefas por ${campo}`);

  return { campo, decrescente };
};

const semTextoVazio = <T>(valor: T | undefined) =>
  valor === "" ? undefined : valor;

const toTarefaFiltros = (filtros: TarefaFiltrosInputDto): TarefaFiltros => ({
  id: filtros.id,
  titulo: semTextoVazio(filtros.titulo),
  statusId: filtros.statusId,
  usuarioId: filtros.usuarioId,
  etapaId: filtros.etapaId,
  dataInicio: semTextoVazio(filtros.dataInicio),
  dataFim: semTextoVazio(filtros.dataFim),
  etapa: semTextoVazio(filtros.etapa),
  status: semTextoVazio(filtros.status),
});

const toTarefaConsulta = (dto: TarefaConsultaInputDto): TarefaConsulta => ({
  pagina: dto.pagina,
  itensPorPagina: dto.itensPorPagina,
  ordenacao: dto.ordenacao && toOrdenacao(dto.ordenacao),
  filtros: dto.filtros && toTarefaFiltros(dto.filtros),
});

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

export const listarTarefas =
  ({ tarefaRepository }: Dependencias) =>
  async (dto: TarefaConsultaInputDto = {}) => {
    const resposta = await tarefaRepository.findTarefas(toTarefaConsulta(dto));

    return { ...resposta, items: resposta.items.map(toTarefaOutputDto) };
  };
