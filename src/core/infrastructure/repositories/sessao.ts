import type { SessaoRepository } from "@/core/application-services/types";
import type { Organizacao, Projeto } from "@/core/domain-model/types";

import { apiClient } from "../http/apiClient";
import { apiRoutes } from "../http/apiRoutes";
import { toCanonicalResponse } from "../http/toCanonicalResponse";
import { unwrapLaravelResponse } from "../http/unwrapLaravelResponse";
import type {
  OrganizacaoResponseDataModel,
  ProjetoResponseDataModel,
  SessaoResponseDataModel,
} from "../types";

const toOrganizacao = (
  dataModel: OrganizacaoResponseDataModel
): Organizacao => ({
  id: dataModel.id,
  nome: dataModel.nome,
  slug: dataModel.slug,
  email: dataModel.email,
  cpfCnpj: dataModel.cpf_cnpj,
  ...(dataModel.papel !== undefined && { papel: dataModel.papel }),
});

const toProjeto = (dataModel: ProjetoResponseDataModel): Projeto => ({
  id: dataModel.id,
  metodologiaId: dataModel.metodologia_id,
  statusId: dataModel.status_id,
  titulo: dataModel.titulo,
  descricao: dataModel.descricao,
  dataInicio: dataModel.data_inicio,
  dataFim: dataModel.data_fim,
  dataVencimento: dataModel.data_vencimento,
  tarefasCount: dataModel.tarefas_count,
  metodologiaDescricao: dataModel.metodologia_descricao,
  statusDescricao: dataModel.status_descricao,
});

// GET /sessao/{organizacao,projeto} devolve o mesmo objeto, com as duas listas
// e sem paginação
const getSessao = async (rota: string) => {
  const { data } = await apiClient.get(rota);
  const [sessao] = unwrapLaravelResponse(data)
    .items as SessaoResponseDataModel[];

  return sessao;
};

export const sessao = (): SessaoRepository => ({
  findOrganizacoes: async () => {
    const dataModel = await getSessao(apiRoutes.SESSAO_ORGANIZACAO);

    return toCanonicalResponse(
      { items: dataModel?.organizacoes ?? [] },
      toOrganizacao
    );
  },

  findProjetos: async () => {
    const dataModel = await getSessao(apiRoutes.SESSAO_PROJETO);

    return toCanonicalResponse({ items: dataModel?.projetos ?? [] }, toProjeto);
  },

  updateOrganizacaoById: async (id) => {
    await apiClient.post(apiRoutes.SESSAO_ORGANIZACAO, { organizacao_id: id });
  },

  updateProjetoById: async (id) => {
    await apiClient.post(apiRoutes.SESSAO_PROJETO, { projeto_id: id });
  },
});
