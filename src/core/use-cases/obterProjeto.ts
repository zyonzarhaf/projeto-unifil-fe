import type {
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

export const obterProjeto =
  ({ projetoRepository }: Dependencias) =>
  async (id: number) => {
    const resposta = await projetoRepository.getProjetoById(id);

    return { ...resposta, items: resposta.items.map(toProjetoOutputDto) };
  };
