import type {
  ComentarioCampoOrdenavel,
  ComentarioFiltros,
  ComentarioRepository,
} from "@/core/application-services/types";
import type { Comentario } from "@/core/domain-model/types";

import { apiClient } from "../http/apiClient";
import { apiRoutes } from "../http/apiRoutes";
import { toCanonicalResponse } from "../http/toCanonicalResponse";
import { toQueryBuilderParams } from "../http/toQueryBuilderParams";
import { unwrapLaravelResponse } from "../http/unwrapLaravelResponse";
import type {
  ComentarioCreationDataModel,
  ComentarioUpdateDataModel,
  ComentarioResponseDataModel,
} from "../types";

const nomesNaApi = {
  filtros: {
    id: "id",
    tarefaId: "tarefa_id",
  } satisfies Record<keyof ComentarioFiltros, string>,
  ordenacao: {
    id: "id",
    createdAt: "created_at",
  } satisfies Record<ComentarioCampoOrdenavel, string>,
};

const toComentario = (dataModel: ComentarioResponseDataModel): Comentario => ({
  id: dataModel.id,
  tarefaId: dataModel.tarefa_id,
  usuarioId: dataModel.usuario_id,
  parentId: dataModel.parent_id,
  conteudo: dataModel.conteudo,
  deletedAt: dataModel.deleted_at,
  createdAt: dataModel.created_at,
  updatedAt: dataModel.updated_at,
  tarefaTitulo: dataModel.tarefa_titulo,
  usuarioNome: dataModel.usuario_nome,
  usuarioEmail: dataModel.usuario_email,
});

// O backend deduz o projeto pela tarefa e o autor pelo token
const toComentarioCreationDataModel = (
  entidade: Omit<
    Comentario,
    | "id"
    | "usuarioId"
    | "deletedAt"
    | "createdAt"
    | "updatedAt"
    | "tarefaTitulo"
    | "usuarioNome"
    | "usuarioEmail"
  > & {
    conteudo: string;
  }
): ComentarioCreationDataModel =>
  entidade.parentId
    ? { parent_id: entidade.parentId, conteudo: entidade.conteudo }
    : { tarefa_id: entidade.tarefaId, conteudo: entidade.conteudo };

// A edição só altera o conteúdo
const toComentarioUpdateDataModel = (
  entidade: Omit<
    Comentario,
    | "id"
    | "usuarioId"
    | "deletedAt"
    | "createdAt"
    | "updatedAt"
    | "tarefaTitulo"
    | "usuarioNome"
    | "usuarioEmail"
  > & {
    conteudo: string;
  }
): ComentarioUpdateDataModel => ({
  conteudo: entidade.conteudo,
});

export const comentario = (): ComentarioRepository => ({
  findComentarios: async (consulta = {}) => {
    const { data } = await apiClient.get(apiRoutes.COMENTARIOS, {
      params: toQueryBuilderParams(consulta, nomesNaApi),
    });

    return toCanonicalResponse(unwrapLaravelResponse(data), toComentario);
  },
  getComentarioById: async (id) => {
    const { data } = await apiClient.get(`${apiRoutes.COMENTARIOS}/${id}`);

    return toCanonicalResponse(unwrapLaravelResponse(data), toComentario);
  },
  createComentario: async (entidade) => {
    const { data } = await apiClient.post(
      apiRoutes.COMENTARIOS,
      toComentarioCreationDataModel(entidade)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toComentario);
  },
  updateComentarioById: async (id, entidade) => {
    const { data } = await apiClient.put(
      `${apiRoutes.COMENTARIOS}/${id}`,
      toComentarioUpdateDataModel(entidade)
    );

    return toCanonicalResponse(unwrapLaravelResponse(data), toComentario);
  },
  deleteComentarioById: async (id) => {
    await apiClient.delete(`${apiRoutes.COMENTARIOS}/${id}`);
  },
});
