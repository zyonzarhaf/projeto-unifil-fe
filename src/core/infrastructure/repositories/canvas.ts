import type {
  CanvasOperacao,
  CanvasRepository,
  EntidadePorTipoDoCanvas,
  EtapaDoCanvas,
  TarefaDoCanvas,
  VinculosDoUsuario,
} from "@/core/application-services/types";
import type {
  CanvasEdge,
  CanvasEntityType,
  CanvasNode,
  CanvasState,
} from "@/core/domain-model/types";

import { apiClient } from "../http/apiClient";
import { apiRoutes } from "../http/apiRoutes";
import { unwrapLaravelResponse } from "../http/unwrapLaravelResponse";
import type {
  CanvasEdgeDto,
  CanvasNodeDto,
  CanvasOperacaoDataModel,
  CanvasResponseDataModel,
  CanvasStateDto,
  CanvasUpdateDataModel,
  EtapaCreationDataModel,
  ProjetoCreationDataModel,
  TarefaCreationDataModel,
  UsuarioCreationDataModel,
} from "../types";

// --- DTO → Domínio ---

const toCanvasNode = (dto: CanvasNodeDto): CanvasNode => ({
  id: dto.id,
  entityType: (dto.entity_type as CanvasEntityType) ?? null,
  entityId: dto.entity_id ?? null,
  entityRef: null,
  type: dto.type ?? null,
  position: dto.position ?? { x: 0, y: 0 },
  data: dto.data ?? {},
  style: dto.style ?? null,
  width: dto.width ?? null,
  height: dto.height ?? null,
});

const toCanvasEdge = (dto: CanvasEdgeDto): CanvasEdge => ({
  id: dto.id,
  source: dto.source,
  target: dto.target,
});

// --- Domínio → DTO ---

const toCanvasNodeDto = (node: CanvasNode): CanvasNodeDto => ({
  id: node.id,
  entity_type: node.entityType,
  entity_id: node.entityId,
  ...(node.entityRef !== null && { entity_ref: node.entityRef }),
  type: node.type,
  position: node.position,
  data: node.data,
  ...(node.style && { style: node.style }),
  ...(node.width != null && { width: node.width }),
  ...(node.height != null && { height: node.height }),
});

const toCanvasEdgeDto = (edge: CanvasEdge): CanvasEdgeDto => ({
  id: edge.id,
  source: edge.source,
  target: edge.target,
});

const toCanvasState = (dto: CanvasStateDto): CanvasState => ({
  nodes: dto.nodes.map(toCanvasNode),
  edges: dto.edges.map(toCanvasEdge),
  viewport: dto.viewport,
});

const toCanvasStateDto = (state: CanvasState): CanvasStateDto => ({
  nodes: state.nodes.map(toCanvasNodeDto),
  edges: state.edges.map(toCanvasEdgeDto),
  viewport: state.viewport,
});

// Mesmo formato dos repositórios de etapa e tarefa
const toEtapaCreationDataModel = (
  entidade: EtapaDoCanvas
): EtapaCreationDataModel => ({
  descricao: entidade.descricao,
  metodologia_id: entidade.metodologiaId,
  duracao: entidade.duracao,
  ordem: entidade.ordem,
});

const toTarefaCreationDataModel = (
  entidade: TarefaDoCanvas
): TarefaCreationDataModel => ({
  status_id: entidade.statusId,
  usuario_id: entidade.usuarioId,
  etapa_id: entidade.etapaId,
  titulo: entidade.titulo,
  descricao: entidade.descricao,
  data_inicio: entidade.dataInicio,
  data_fim: entidade.dataFim,
  prioridade: entidade.prioridade,
  horas_gastas: entidade.horasGastas,
});

const toProjetoCreationDataModel = (
  entidade: EntidadePorTipoDoCanvas["projeto"]
): ProjetoCreationDataModel => ({
  metodologia_id: entidade.metodologiaId,
  status_id: entidade.statusId,
  titulo: entidade.titulo,
  descricao: entidade.descricao,
  data_inicio: entidade.dataInicio,
  data_fim: entidade.dataFim,
  data_vencimento: entidade.dataVencimento,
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

const toUsuarioCreationDataModel = ({
  usuario,
  vinculos,
}: EntidadePorTipoDoCanvas["usuario"]): UsuarioCreationDataModel => ({
  email: usuario.email,
  nome: usuario.nome,
  sobrenome: usuario.sobrenome,
  usuario: usuario.usuario,
  // A confirmação já foi conferida no caso de uso
  ...(usuario.senha && {
    password: usuario.senha,
    password_confirmation: usuario.senha,
  }),
  ...toVinculosDataModel(vinculos),
});

// ref na criação, id na atualização
const toIdentificacao = (operacao: CanvasOperacao) =>
  operacao.acao === "criar" ? { ref: operacao.ref } : { id: operacao.id };

const toCanvasOperacaoDataModel = (
  operacao: CanvasOperacao
): CanvasOperacaoDataModel => {
  switch (operacao.entidade) {
    case "etapa":
      return {
        entidade: "etapa",
        acao: operacao.acao,
        ...toIdentificacao(operacao),
        dados: toEtapaCreationDataModel(operacao.dados),
      };
    case "tarefa":
      return {
        entidade: "tarefa",
        acao: operacao.acao,
        ...toIdentificacao(operacao),
        dados: toTarefaCreationDataModel(operacao.dados),
      };
    case "projeto":
      return {
        entidade: "projeto",
        acao: operacao.acao,
        ...toIdentificacao(operacao),
        dados: toProjetoCreationDataModel(operacao.dados),
      };
    case "metodologia":
    case "papel":
    case "status":
      return {
        entidade: operacao.entidade,
        acao: operacao.acao,
        ...toIdentificacao(operacao),
        dados: { descricao: operacao.dados.descricao },
      };
    case "usuario":
      return {
        entidade: "usuario",
        acao: operacao.acao,
        ...toIdentificacao(operacao),
        dados: toUsuarioCreationDataModel(operacao.dados),
      };
  }
};

const EMPTY_STATE: CanvasState = {
  nodes: [],
  edges: [],
  viewport: { x: 0, y: 0, zoom: 1 },
};

// O resource vem em { data: { projeto_id, canvas_state } }; canvas nunca salvo
// vem com canvas_state nulo
const toCanvasStateDaResposta = (resposta: unknown) => {
  const dataModel = unwrapLaravelResponse(resposta).items[0] as
    CanvasResponseDataModel | undefined;

  return dataModel?.canvas_state
    ? toCanvasState(dataModel.canvas_state)
    : EMPTY_STATE;
};

export const canvas = (): CanvasRepository => ({
  getCanvas: async () => {
    const { data } = await apiClient.get(apiRoutes.CANVAS);

    return toCanvasStateDaResposta(data);
  },

  saveCanvas: async (state, operacoes) => {
    const corpo: CanvasUpdateDataModel = {
      canvas_state: toCanvasStateDto(state),
      operacoes: operacoes.map(toCanvasOperacaoDataModel),
    };
    const { data } = await apiClient.put(apiRoutes.CANVAS, corpo);

    return toCanvasStateDaResposta(data);
  },
});
