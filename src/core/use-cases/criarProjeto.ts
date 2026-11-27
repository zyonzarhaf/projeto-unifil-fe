import type {
  ProjetoInputDto,
  ProjetoRepository,
} from "@/core/application-services/types";
import type { Projeto } from "@/core/domain-model/types";

type Dependencias = { projetoRepository: ProjetoRepository };

const toProjeto = (
  dto: ProjetoInputDto
): Omit<
  Projeto,
  "id" | "tarefasCount" | "metodologiaDescricao" | "statusDescricao"
> => {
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
  };
};

export const criarProjeto =
  ({ projetoRepository }: Dependencias) =>
  async (dto: ProjetoInputDto) => {
    await projetoRepository.createProjeto(toProjeto(dto));
  };
