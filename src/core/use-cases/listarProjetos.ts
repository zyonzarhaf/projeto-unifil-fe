import type {
  ProjetoConsulta,
  ProjetoOutputDto,
  ProjetoRepository,
} from "@/core/application-services/types";
import type { Projeto } from "@/core/domain-model/types";

type Dependencias = { projetoRepository: ProjetoRepository };

const toProjetoOutputDto = (projeto: Projeto): ProjetoOutputDto => ({
  id: projeto.id,
  metodologiaId: projeto.metodologiaId,
  statusId: projeto.statusId,
  titulo: projeto.titulo,
  descricao: projeto.descricao,
  dataInicio: projeto.dataInicio,
  dataFim: projeto.dataFim,
  dataVencimento: projeto.dataVencimento,
  tarefasCount: projeto.tarefasCount,
  metodologiaDescricao: projeto.metodologiaDescricao,
  statusDescricao: projeto.statusDescricao,
});

export const listarProjetos =
  ({ projetoRepository }: Dependencias) =>
  async (consulta?: ProjetoConsulta, options?: { signal?: AbortSignal }) => {
    const resposta = await projetoRepository.findProjetos(consulta, options);

    return { ...resposta, items: resposta.items.map(toProjetoOutputDto) };
  };
