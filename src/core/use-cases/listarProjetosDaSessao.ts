import type {
  ProjetoOutputDto,
  SessaoRepository,
} from "@/core/application-services/types";
import type { Projeto } from "@/core/domain-model/types";

type Dependencias = { sessaoRepository: SessaoRepository };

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

// Projetos da organização da sessão
export const listarProjetosDaSessao =
  ({ sessaoRepository }: Dependencias) =>
  async () => {
    const resposta = await sessaoRepository.findProjetos();

    return { ...resposta, items: resposta.items.map(toProjetoOutputDto) };
  };
