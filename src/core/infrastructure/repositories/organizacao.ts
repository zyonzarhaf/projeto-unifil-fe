import type {
  OrganizacaoCampoOrdenavel,
  OrganizacaoFiltros,
  OrganizacaoRepository,
} from "@/core/application-services/types";
import type { Organizacao } from "@/core/domain-model/types";

import { apiClient } from "../http/apiClient";
import { apiRoutes } from "../http/apiRoutes";
import { toCanonicalResponse } from "../http/toCanonicalResponse";
import { toQueryBuilderParams } from "../http/toQueryBuilderParams";
import { unwrapLaravelResponse } from "../http/unwrapLaravelResponse";
import type {
  OrganizacaoCreationDataModel,
  OrganizacaoResponseDataModel,
} from "../types";

// TODO: a API ainda não tem CRUD de organizações; conferir os nomes com
// allowedFilters/allowedSorts quando o controller existir
const nomesNaApi = {
  filtros: {
    id: "id",
    nome: "nome",
    slug: "slug",
    email: "email",
    cpfCnpj: "cpf_cnpj",
  } satisfies Record<keyof OrganizacaoFiltros, string>,
  ordenacao: {
    id: "id",
    nome: "nome",
    slug: "slug",
    email: "email",
  } satisfies Record<OrganizacaoCampoOrdenavel, string>,
};

const toOrganizacao = (
  dataModel: OrganizacaoResponseDataModel
): Organizacao => ({
  id: dataModel.id,
  nome: dataModel.nome,
  slug: dataModel.slug,
  email: dataModel.email,
  cpfCnpj: dataModel.cpf_cnpj,
});

const toOrganizacaoCreationDataModel = (
  entidade: Omit<Organizacao, "id">
): OrganizacaoCreationDataModel => ({
  nome: entidade.nome,
  slug: entidade.slug,
  email: entidade.email,
  cpf_cnpj: entidade.cpfCnpj,
});

export const organizacao = (): OrganizacaoRepository => ({
  findOrganizacoes: async (consulta = {}, options) => {
    const { data } = await apiClient.get(apiRoutes.ORGANIZACOES, {
      params: toQueryBuilderParams(consulta, nomesNaApi),
      ...(options?.signal && { signal: options.signal }),
    });

    return toCanonicalResponse(unwrapLaravelResponse(data), toOrganizacao);
  },
  getOrganizacaoById: async (id) => {
    const { data } = await apiClient.get(`${apiRoutes.ORGANIZACOES}/${id}`);

    return toCanonicalResponse(unwrapLaravelResponse(data), toOrganizacao);
  },
  createOrganizacao: async (entidade) => {
    const { data } = await apiClient.post(
      apiRoutes.ORGANIZACOES,
      toOrganizacaoCreationDataModel(entidade)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toOrganizacao);
  },
  updateOrganizacaoById: async (id, entidade) => {
    const { data } = await apiClient.put(
      `${apiRoutes.ORGANIZACOES}/${id}`,
      toOrganizacaoCreationDataModel(entidade)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toOrganizacao);
  },
  deleteOrganizacaoById: async (id) => {
    await apiClient.delete(`${apiRoutes.ORGANIZACOES}/${id}`);
  },
});
