import type {
  UsuarioCampoOrdenavel,
  UsuarioFiltros,
  UsuarioRepository,
  VinculosDoUsuario,
} from "@/core/application-services/types";
import type { Usuario } from "@/core/domain-model/types";

import { apiClient } from "../http/apiClient";
import { apiRoutes } from "../http/apiRoutes";
import { toCanonicalResponse } from "../http/toCanonicalResponse";
import { toQueryBuilderParams } from "../http/toQueryBuilderParams";
import { unwrapLaravelResponse } from "../http/unwrapLaravelResponse";
import type {
  UsuarioCreationDataModel,
  UsuarioResponseDataModel,
} from "../types";

const nomesNaApi = {
  filtros: {
    id: "id",
    nome: "nome",
    sobrenome: "sobrenome",
    email: "email",
  } satisfies Record<keyof UsuarioFiltros, string>,
  ordenacao: {
    id: "id",
    nome: "nome",
    sobrenome: "sobrenome",
    email: "email",
  } satisfies Record<UsuarioCampoOrdenavel, string>,
};

const toUsuario = (dataModel: UsuarioResponseDataModel): Usuario => ({
  id: dataModel.id,
  nome: dataModel.nome,
  sobrenome: dataModel.sobrenome,
  usuario: dataModel.usuario,
  email: dataModel.email,
  organizacoesPapeis: dataModel.organizacoes_papeis.map((op) => ({
    organizacaoId: op.organizacao_id,
    organizacaoNome: op.organizacao_nome,
    papel: op.papel,
  })),
});

const toVinculosDataModel = (
  vinculos: VinculosDoUsuario
): Pick<UsuarioCreationDataModel, "papel" | "organizacoes_papeis"> => {
  switch (vinculos.tipo) {
    case "preservar":
      return {};
    case "papelNaSessao":
      return { papel: vinculos.papel };
    case "substituir":
      return {
        organizacoes_papeis: vinculos.organizacoesPapeis.map((op) => ({
          organizacao_id: op.organizacaoId,
          ...(op.papel && { papel: op.papel }),
        })),
      };
  }
};

const toUsuarioCreationDataModel = (
  entidade: Omit<Usuario, "id" | "organizacoesPapeis">,
  vinculos: VinculosDoUsuario
): UsuarioCreationDataModel => ({
  email: entidade.email,
  nome: entidade.nome,
  sobrenome: entidade.sobrenome,
  usuario: entidade.usuario,
  // A confirmação já foi conferida no caso de uso
  ...(entidade.senha && {
    password: entidade.senha,
    password_confirmation: entidade.senha,
  }),
  ...toVinculosDataModel(vinculos),
});

export const usuario = (): UsuarioRepository => ({
  createUsuario: async (entidade, vinculos) => {
    const { data } = await apiClient.post(
      apiRoutes.USUARIOS,
      toUsuarioCreationDataModel(entidade, vinculos)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toUsuario);
  },

  deleteUsuarioById: async (id) => {
    await apiClient.delete(`${apiRoutes.USUARIOS}/${id}`);
  },

  findUsuarios: async (consulta = {}) => {
    const { data } = await apiClient.get(apiRoutes.USUARIOS, {
      params: toQueryBuilderParams(consulta, nomesNaApi),
    });

    return toCanonicalResponse(unwrapLaravelResponse(data), toUsuario);
  },

  getUsuarioById: async (id) => {
    const { data } = await apiClient.get(`${apiRoutes.USUARIOS}/${id}`);

    return toCanonicalResponse(unwrapLaravelResponse(data), toUsuario);
  },

  updateUsuarioById: async (id, entidade, vinculos) => {
    const { data } = await apiClient.put(
      `${apiRoutes.USUARIOS}/${id}`,
      toUsuarioCreationDataModel(entidade, vinculos)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toUsuario);
  },
});
