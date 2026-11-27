import type { Edge, Node } from "@xyflow/react";

import type {
  CanvasNodeOutputDto,
  InputDtoPorEntidadeDoCanvas,
} from "@/core/application-services/types";
import type { EtapaFormViewModel } from "@/ui/presenters/EtapaFormPresenter";
import type { ProjetoFormViewModel } from "@/ui/presenters/ProjetoFormPresenter";
import type { TarefaFormViewModel } from "@/ui/presenters/TarefaFormPresenter";
import type { UsuarioFormViewModel } from "@/ui/presenters/UsuarioFormPresenter";

export type CanvasEntityType = NonNullable<CanvasNodeOutputDto["entityType"]>;

export type ResolvedEtapa = {
  descricao: string;
  ordem: number | null;
  duracao: number | null;
};

export type ResolvedTarefa = {
  titulo: string;
  statusDescricao: string | null;
  statusCor: string | null;
  userName: string | null;
  prioridade: string | null;
};

// Demais entidades: nome e um detalhe (status do projeto, e-mail do usuário)
export type ResolvedEntidade = {
  titulo: string;
  detalhe: string | null;
};

export type CanvasNodeData = {
  label: string;
  rotation?: number;
  entity_type: CanvasEntityType | null;
  entity_id: number | null;
  // Entidade criada no canvas e ainda não salva: aponta para a operação
  entity_ref?: string | null | undefined;
  entityData?: ResolvedEtapa | ResolvedTarefa | ResolvedEntidade | undefined;
  // entityData veio do formulário do canvas, não da API
  pendente?: boolean | undefined;
};

export type RectangleNode = Node<CanvasNodeData, "rectangle">;
export type CircleNode = Node<CanvasNodeData, "circle">;
export type DiamondNode = Node<CanvasNodeData, "diamond">;
export type TextNode = Node<CanvasNodeData, "text">;

export type CanvasNodeType =
  RectangleNode | CircleNode | DiamondNode | TextNode;

export type CanvasEdgeType = Edge;

export type FormularioPorEntidade = {
  etapa: EtapaFormViewModel["form"];
  metodologia: { descricao: string };
  papel: { descricao: string };
  projeto: ProjetoFormViewModel["form"];
  status: { descricao: string };
  tarefa: TarefaFormViewModel["form"];
  usuario: UsuarioFormViewModel["form"];
};

export type ResumoPorEntidade = {
  etapa: ResolvedEtapa;
  metodologia: ResolvedEntidade;
  papel: ResolvedEntidade;
  projeto: ResolvedEntidade;
  status: ResolvedEntidade;
  tarefa: ResolvedTarefa;
  usuario: ResolvedEntidade;
};

export type TarefaDoFormulario = FormularioPorEntidade["tarefa"];
export type EtapaDoFormulario = FormularioPorEntidade["etapa"];

// O que o drawer edita: id nulo cria; formulario reabre uma edição ainda não
// salva. A ordem da etapa não está no formulário: a edição mantém a gravada
export type AlvoDoFormulario = {
  [E in CanvasEntityType]: {
    entidade: E;
    id: number | null;
    formulario?: FormularioPorEntidade[E] | undefined;
    ordem?: number | null | undefined;
  };
}[CanvasEntityType];

// Dados para a operação do save, o formulário para reabrir e o resumo que o nó
// mostra até salvar
export type ResultadoDoFormulario = {
  [E in CanvasEntityType]: {
    entidade: E;
    dados: InputDtoPorEntidadeDoCanvas[E];
    formulario: FormularioPorEntidade[E];
    resumo: ResumoPorEntidade[E];
  };
}[CanvasEntityType];
