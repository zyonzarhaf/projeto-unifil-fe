import type {
  Autenticador,
  UsuarioCampoOrdenavel,
  UsuarioFiltros,
  UsuarioRepository,
} from "@/core/application-services/types";
import type {
  OrganizacaoPapel,
  Usuario,
  UsuarioAutenticado,
} from "@/core/domain-model/types";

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

// O formato dos vínculos depende de quem grava: o super-administrador envia a
// lista de organizações, o administrador só o papel na organização da sessão,
// e quem edita o próprio usuário não envia nenhum dos dois
const toVinculosDataModel = (
  organizacoesPapeis: OrganizacaoPapel[] | undefined,
  autenticado: UsuarioAutenticado | null,
  editandoOProprioUsuario: boolean
): Pick<UsuarioCreationDataModel, "papel" | "organizacoes_papeis"> => {
  if (!organizacoesPapeis || !autenticado || editandoOProprioUsuario) return {};

  if (autenticado.permissoes.includes("usuarios.atribuir-organizacoes"))
    return {
      organizacoes_papeis: organizacoesPapeis.map((op) => ({
        organizacao_id: op.organizacaoId,
        ...(op.papel && { papel: op.papel }),
      })),
    };

  const papel = organizacoesPapeis.find(
    (op) => op.organizacaoId === autenticado.organizacaoId
  )?.papel;

  return papel ? { papel } : {};
};

const toUsuarioCreationDataModel = (
  entidade: Omit<Usuario, "id">,
  autenticado: UsuarioAutenticado | null,
  editandoOProprioUsuario: boolean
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
  ...toVinculosDataModel(
    entidade.organizacoesPapeis,
    autenticado,
    editandoOProprioUsuario
  ),
});

type Dependencias = { autenticador: Autenticador };

export const usuario = ({ autenticador }: Dependencias): UsuarioRepository => ({
  createUsuario: async (entidade) => {
    const { data } = await apiClient.post(
      apiRoutes.USUARIOS,
      toUsuarioCreationDataModel(
        entidade,
        autenticador.usuarioAutenticado(),
        false
      )
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toUsuario);
  },

  deleteUsuarioById: async (id) => {
    await apiClient.delete(`${apiRoutes.USUARIOS}/${id}`);
  },

  findUsuarios: async (consulta = {}, options) => {
    const { data } = await apiClient.get(apiRoutes.USUARIOS, {
      params: toQueryBuilderParams(consulta, nomesNaApi),
      ...(options?.signal && { signal: options.signal }),
    });

    return toCanonicalResponse(unwrapLaravelResponse(data), toUsuario);
  },

  getUsuarioById: async (id) => {
    const { data } = await apiClient.get(`${apiRoutes.USUARIOS}/${id}`);

    return toCanonicalResponse(unwrapLaravelResponse(data), toUsuario);
  },

  updateUsuarioById: async (id, entidade) => {
    const autenticado = autenticador.usuarioAutenticado();
    const { data } = await apiClient.put(
      `${apiRoutes.USUARIOS}/${id}`,
      toUsuarioCreationDataModel(entidade, autenticado, id === autenticado?.id)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toUsuario);
  },
});
