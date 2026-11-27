import type {
  TarefaInputDto,
  TarefaRepository,
} from "@/core/application-services/types";
import type { Tarefa } from "@/core/domain-model/types";

type Dependencias = { tarefaRepository: TarefaRepository };

const toTarefa = (dto: TarefaInputDto): Omit<Tarefa, "id" | "projetoId"> => {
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
    prioridade: null,
    projetoTitulo: null,
    statusDescricao: null,
    etapaDescricao: null,
    usuarioNome: null,
  };
};

export const atualizarTarefa =
  ({ tarefaRepository }: Dependencias) =>
  async (id: number, dto: TarefaInputDto) => {
    await tarefaRepository.updateTarefaById(id, toTarefa(dto));
  };
