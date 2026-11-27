import type {
  TarefaInputDto,
  TarefaRepository,
} from "@/core/application-services/types";
import type { Tarefa } from "@/core/domain-model/types";

type Dependencias = { tarefaRepository: TarefaRepository };

const toTarefa = (
  dto: TarefaInputDto
): Omit<
  Tarefa,
  | "id"
  | "projetoId"
  | "projetoTitulo"
  | "statusDescricao"
  | "etapaDescricao"
  | "usuarioNome"
> => {
  const { statusId } = dto;

  if (statusId === null) throw new Error("Status é obrigatório");

  return {
    usuarioId: dto.usuarioId,
    etapaId: dto.etapaId,
    titulo: dto.titulo,
    descricao: dto.descricao ?? null,
    dataInicio: dto.dataInicio,
    dataFim: dto.dataFim,
    statusId,
    prioridade: dto.prioridade,
    horasGastas: dto.horasGastas,
  };
};

export const atualizarTarefa =
  ({ tarefaRepository }: Dependencias) =>
  async (id: number, dto: TarefaInputDto) => {
    await tarefaRepository.updateTarefaById(id, toTarefa(dto));
  };
