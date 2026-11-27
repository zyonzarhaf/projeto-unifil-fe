import type {
  ProjetoInputDto,
  ProjetoRepository,
} from "@/core/application-services/types";
import type { Projeto } from "@/core/domain-model/types";

type Dependencias = { projetoRepository: ProjetoRepository };

const toProjeto = (dto: ProjetoInputDto): Omit<Projeto, "id"> => {
  const { metodologiaId, statusId } = dto;

  if (metodologiaId === null) throw new Error("Metodologia é obrigatória");
  if (statusId === null) throw new Error("Status é obrigatório");

  return {
    titulo: dto.titulo,
    descricao: dto.descricao,
    dataInicio: dto.dataInicio,
    dataFim: dto.dataFim,
    dataVencimento: dto.dataVencimento,
    metodologiaId,
    statusId,
    tarefasCount: null,
    metodologiaDescricao: null,
    statusDescricao: null,
  };
};

export const atualizarProjeto =
  ({ projetoRepository }: Dependencias) =>
  async (id: number, dto: ProjetoInputDto) => {
    await projetoRepository.updateProjetoById(id, toProjeto(dto));
  };
