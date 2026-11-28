import type {
  Edge,
  Node,
  OnConnect,
  OnEdgesChange,
  OnNodeDrag,
  OnNodesChange,
  Viewport,
} from "@xyflow/react";
import { addEdge, applyEdgeChanges, applyNodeChanges } from "@xyflow/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type {
  CanvasOperacaoInputDto,
  CanvasOutputDto,
  PosicaoDeNoOutputDto,
} from "@/core/application-services/types";
import { canvas as canvasAdapter } from "@/ui/adapters/canvas";
import { useAuth } from "@/ui/context/useAuth";
import { CanvasEntidadesPresenter } from "@/ui/presenters/CanvasEntidadesPresenter";
import { CanvasPresenter } from "@/ui/presenters/CanvasPresenter";

import {
  camadasPossiveis,
  mudarCamada,
  type DirecaoDaCamada,
} from "../components/canvas/camadas";
import { tiposDoCanvas } from "../components/canvas/entidades";
import type {
  AlvoDoFormulario,
  CanvasEntityType,
  CanvasNodeData,
  FormularioPorEntidade,
  ResultadoDoFormulario,
} from "../components/canvas/types";

import { useCanvas } from "./useCanvas";

// Criação ou edição feita no canvas, gravada no próximo save, com o
// formulário para reabrir
type Pendente = {
  [E in CanvasEntityType]: {
    operacao: Extract<CanvasOperacaoInputDto, { entidade: E }>;
    formulario: FormularioPorEntidade[E];
  };
}[CanvasEntityType];

// --- Auxiliares ---

// Medição e seleção vêm do próprio React Flow e não mudam o canvas gravado
const alteraOCanvas = (changes: { type: string }[]) =>
  changes.some((c) => c.type !== "dimensions" && c.type !== "select");

// Nós com dados do formulário mantêm o resumo até o save
function injectEntityData(
  nodes: Node<CanvasNodeData>[],
  entidades: Map<string, NonNullable<CanvasNodeData["entityData"]>>
): Node<CanvasNodeData>[] {
  return nodes.map((node) => {
    const { entity_type, entity_id, pendente } = node.data;
    if (pendente) return { ...node, className: "canvas-node-pendente" };

    if (!entity_type || !entity_id) {
      // Remove o entityData obsoleto se a entidade foi desvinculada
      if (node.data.entityData) {
        return { ...node, data: { ...node.data, entityData: undefined } };
      }

      return node;
    }

    const entityData = entidades.get(`${entity_type}#${entity_id}`);

    if (entityData && entityData !== node.data.entityData) {
      return { ...node, data: { ...node.data, entityData } };
    }

    return node;
  });
}

// Ids vinculados de cada tipo, ordenados para a chave da query não mudar à toa
const collectBoundIds = (nodes: Node<CanvasNodeData>[]) =>
  Object.fromEntries(
    tiposDoCanvas.map((tipo) => [
      tipo,
      [
        ...new Set(
          nodes
            .filter(
              (node) => node.data.entity_type === tipo && node.data.entity_id
            )
            .map((node) => node.data.entity_id as number)
        ),
      ].sort((a, b) => a - b),
    ])
  ) as Record<CanvasEntityType, number[]>;

const chaveDaOperacao = (operacao: CanvasOperacaoInputDto) =>
  operacao.acao === "criar"
    ? `ref:${operacao.ref}`
    : `${operacao.entidade}#${operacao.id}`;

const substituirPendente = (pendentes: Pendente[], proximo: Pendente) => [
  ...pendentes.filter(
    (p) => chaveDaOperacao(p.operacao) !== chaveDaOperacao(proximo.operacao)
  ),
  proximo,
];

const semCriacao = (pendentes: Pendente[], ref: string | null | undefined) =>
  ref
    ? pendentes.filter(
        (p) => !(p.operacao.acao === "criar" && p.operacao.ref === ref)
      )
    : pendentes;

const toPendente = (
  resultado: ResultadoDoFormulario,
  identificacao:
    { acao: "criar"; ref: string } | { acao: "atualizar"; id: number }
): Pendente =>
  // entidade, dados e formulario vêm do mesmo resultado: o TypeScript não
  // relaciona os três pela união
  ({
    operacao: {
      entidade: resultado.entidade,
      ...identificacao,
      dados: resultado.dados,
    },
    formulario: resultado.formulario,
  }) as Pendente;

const semVinculo = (data: CanvasNodeData): CanvasNodeData => ({
  ...data,
  entity_type: null,
  entity_id: null,
  entity_ref: null,
  entityData: undefined,
  pendente: undefined,
});

// --- Hook ---

export const useCanvasEditor = () => {
  const { user } = useAuth();
  const [nodes, setNodes] = useState<Node<CanvasNodeData>[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [viewport, setViewport] = useState<Viewport>({ x: 0, y: 0, zoom: 1 });
  const [dirty, setDirty] = useState(false);
  const [pendentes, setPendentes] = useState<Pendente[]>([]);
  // Outra pessoa salvou enquanto havia alterações locais
  const [conflito, setConflito] = useState<{ usuarioId: number } | null>(null);

  const carregado = useRef(false);

  // Nós que outra pessoa está arrastando: só a posição, sem marcar alteração
  // local; o canvas no banco muda quando ela salvar
  const aoMoverNos = useCallback((posicoes: PosicaoDeNoOutputDto[]) => {
    const porId = new Map(posicoes.map((p) => [p.nodeId, p]));

    setNodes((nds) =>
      nds.map((n) => {
        const posicao = porId.get(n.id);

        return posicao ? { ...n, position: { x: posicao.x, y: posicao.y } } : n;
      })
    );
  }, []);

  const vinculadas = useMemo(() => collectBoundIds(nodes), [nodes]);

  const {
    canvas,
    vinculadas: { listas },
    participantes,
    cursores,
    salvoPorOutro,
    enviarCursor,
    enviarPosicoes,
    saveCanvasMutation,
  } = useCanvas({
    canvas: { enabled: true },
    vinculadas: { enabled: true, ids: vinculadas },
    tempoReal: {
      enabled: true,
      projetoId: user?.projetoId ?? null,
      usuarioId: user?.id ?? null,
      aoMoverNos,
    },
  });

  const aplicar = useCallback((salvo: CanvasOutputDto) => {
    const viewModel = CanvasPresenter({ canvas: salvo });

    setNodes(canvasAdapter.toRfNodes(viewModel.nos));
    setEdges(canvasAdapter.toRfEdges(viewModel.arestas));
    setViewport(viewModel.viewport);
    setPendentes([]);
    setDirty(false);
    setConflito(null);
  }, []);

  // --- Carrega o estado do canvas ---
  useEffect(() => {
    if (!canvas.data || carregado.current) return;

    carregado.current = true;
    aplicar(canvas.data);
  }, [canvas.data, aplicar]);

  const { refetch } = canvas;

  // Descarta as alterações locais e traz o canvas gravado
  const recarregar = useCallback(async () => {
    const { data } = await refetch();
    if (data) aplicar(data);
  }, [refetch, aplicar]);

  // --- Save de outra pessoa ---
  useEffect(() => {
    if (!salvoPorOutro) return;

    if (dirty) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setConflito({ usuarioId: salvoPorOutro.usuarioId });
      return;
    }

    void recarregar();
    // Só reage a um aviso novo, não à mudança de dirty
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [salvoPorOutro]);

  // --- Dados das entidades vinculadas ---
  const { entidades } = useMemo(
    () => CanvasEntidadesPresenter({ listas }),
    [listas]
  );

  const nodesComDados = useMemo(
    () => injectEntityData(nodes, entidades),
    [nodes, entidades]
  );

  // --- Handlers de mudança de nós e arestas ---

  const onNodesChange: OnNodesChange = useCallback((changes) => {
    setNodes((nds) => applyNodeChanges(changes, nds) as Node<CanvasNodeData>[]);
    if (alteraOCanvas(changes)) setDirty(true);
  }, []);

  const onEdgesChange: OnEdgesChange = useCallback((changes) => {
    setEdges((eds) => applyEdgeChanges(changes, eds));
    if (alteraOCanvas(changes)) setDirty(true);
  }, []);

  const onNodesDelete = useCallback((deleted: Node[]) => {
    const deletedIds = new Set(deleted.map((n) => n.id));
    setEdges((eds) =>
      eds.filter((e) => !deletedIds.has(e.source) && !deletedIds.has(e.target))
    );
    // Criação de entidade só existe pelo nó que a criou
    setPendentes((atuais) =>
      deleted.reduce(
        (acc, node) =>
          semCriacao(acc, (node.data as CanvasNodeData).entity_ref),
        atuais
      )
    );
  }, []);

  // Avisa os outros participantes durante o arrasto (vários nós selecionados
  // vêm juntos)
  const onNodeDrag: OnNodeDrag<Node<CanvasNodeData>> = useCallback(
    (_event, _node, arrastados) =>
      enviarPosicoes(
        arrastados.map((n) => ({
          nodeId: n.id,
          x: n.position.x,
          y: n.position.y,
        }))
      ),
    [enviarPosicoes]
  );

  const onConnect: OnConnect = useCallback((connection) => {
    setEdges((eds) => addEdge(connection, eds));
    setDirty(true);
  }, []);

  // --- Operações de nó ---

  const addNode = useCallback(
    (type: string, position: { x: number; y: number }) => {
      const id = `node_${Date.now()}`;
      const style =
        type === "circle" || type === "diamond"
          ? { width: 100, height: 100 }
          : type === "text"
            ? { width: 120, height: 32 }
            : { width: 140, height: 60 };
      const newNode: Node<CanvasNodeData> = {
        id,
        type,
        position,
        data: {
          label: "",
          rotation: 0,
          entity_type: null,
          entity_id: null,
          entity_ref: null,
        },
        style,
      };
      setNodes((nds) => [...nds, newNode]);
      setDirty(true);
    },
    []
  );

  const nodePorId = useCallback(
    (nodeId: string) => nodes.find((n) => n.id === nodeId),
    [nodes]
  );

  const deleteNode = useCallback(
    (nodeId: string) => {
      setPendentes((atuais) =>
        semCriacao(atuais, nodePorId(nodeId)?.data.entity_ref)
      );
      setNodes((nds) => nds.filter((n) => n.id !== nodeId));
      setEdges((eds) =>
        eds.filter((e) => e.source !== nodeId && e.target !== nodeId)
      );
      setDirty(true);
    },
    [nodePorId]
  );

  // Ordem de sobreposição: muda a posição do nó na lista, que vai no save
  const moverCamada = useCallback(
    (nodeId: string, direcao: DirecaoDaCamada) => {
      setNodes((nds) => mudarCamada(nds, nodeId, direcao));
      setDirty(true);
    },
    []
  );

  const camadasDoNo = useCallback(
    (nodeId: string) => camadasPossiveis(nodes, nodeId),
    [nodes]
  );

  const bindEntity = useCallback(
    (nodeId: string, entityType: CanvasEntityType, entityId: number) => {
      setPendentes((atuais) =>
        semCriacao(atuais, nodePorId(nodeId)?.data.entity_ref)
      );
      setNodes((nds) =>
        nds.map((n) =>
          n.id === nodeId
            ? {
                ...n,
                data: {
                  ...semVinculo(n.data),
                  entity_type: entityType,
                  entity_id: entityId,
                },
              }
            : n
        )
      );
      setDirty(true);
    },
    [nodePorId]
  );

  const unbindEntity = useCallback(
    (nodeId: string) => {
      setPendentes((atuais) =>
        semCriacao(atuais, nodePorId(nodeId)?.data.entity_ref)
      );
      setNodes((nds) =>
        nds.map((n) =>
          n.id === nodeId ? { ...n, data: semVinculo(n.data) } : n
        )
      );
      setDirty(true);
    },
    [nodePorId]
  );

  // --- Criação e edição de entidades pelo canvas ---

  // O que o formulário abre para o nó: a edição pendente, a entidade gravada
  // ou uma criação nova da entidade escolhida
  const alvoDoNo = useCallback(
    (nodeId: string, entidade?: CanvasEntityType): AlvoDoFormulario | null => {
      const data = nodePorId(nodeId)?.data;
      if (!data) return null;

      const tipo = data.entity_type ?? entidade;
      if (!tipo) return null;

      const chave = data.entity_ref
        ? `ref:${data.entity_ref}`
        : data.entity_id
          ? `${tipo}#${data.entity_id}`
          : null;
      const pendente = pendentes.find(
        (p) => chaveDaOperacao(p.operacao) === chave
      );
      const id = data.entity_ref ? null : (data.entity_id ?? null);

      if (pendente) {
        // Mesmo par entidade/formulario do pendente
        return {
          entidade: pendente.operacao.entidade,
          id,
          formulario: pendente.formulario,
          ...(pendente.operacao.entidade === "etapa" && {
            ordem: pendente.operacao.dados.ordem,
          }),
        } as AlvoDoFormulario;
      }

      return { entidade: tipo, id };
    },
    [nodePorId, pendentes]
  );

  const aplicarFormulario = useCallback(
    (nodeId: string, resultado: ResultadoDoFormulario) => {
      const data = nodePorId(nodeId)?.data;
      if (!data) return;

      const { entidade, resumo } = resultado;

      // Entidade gravada: atualiza e mostra o resumo em todo nó que a vincula
      if (data.entity_id && !data.entity_ref) {
        const id = data.entity_id;

        setPendentes((atuais) =>
          substituirPendente(
            atuais,
            toPendente(resultado, { acao: "atualizar", id })
          )
        );
        setNodes((nds) =>
          nds.map((n) =>
            n.data.entity_type === entidade && n.data.entity_id === id
              ? {
                  ...n,
                  data: { ...n.data, entityData: resumo, pendente: true },
                }
              : n
          )
        );
        setDirty(true);
        return;
      }

      // Criação: a ref liga o nó à operação até o backend devolver o id
      const ref = data.entity_ref ?? `${entidade}-${nodeId}-${Date.now()}`;

      setPendentes((atuais) =>
        substituirPendente(
          atuais,
          toPendente(resultado, { acao: "criar", ref })
        )
      );
      setNodes((nds) =>
        nds.map((n) =>
          n.id === nodeId
            ? {
                ...n,
                data: {
                  ...n.data,
                  entity_type: entidade,
                  entity_id: null,
                  entity_ref: ref,
                  entityData: resumo,
                  pendente: true,
                },
              }
            : n
        )
      );
      setDirty(true);
    },
    [nodePorId]
  );

  // --- Salvar ---

  const saveCanvas = saveCanvasMutation.mutateAsync;

  // Falha mantém as alterações locais; a mensagem sai pela notificação
  const save = useCallback(async () => {
    const salvo = await saveCanvas({
      nodes: canvasAdapter.fromRfNodes(nodes),
      edges: canvasAdapter.fromRfEdges(edges),
      viewport,
      operacoes: pendentes.map((p) => p.operacao),
    }).catch(() => null);

    if (salvo) aplicar(salvo);
  }, [nodes, edges, viewport, pendentes, saveCanvas, aplicar]);

  const nomeDe = (usuarioId: number) =>
    participantes.find((p) => p.id === usuarioId)?.nome ?? "Outra pessoa";

  return {
    nodes: nodesComDados,
    edges,
    viewport,
    dirty,
    pendentes: pendentes.length,
    participantes,
    cursores,
    enviarCursor,
    onNodeDrag,
    conflito: conflito && { autor: nomeDe(conflito.usuarioId) },
    loading: canvas.isPending,
    saving: saveCanvasMutation.isPending,
    onNodesChange,
    onEdgesChange,
    onNodesDelete,
    onConnect,
    addNode,
    deleteNode,
    moverCamada,
    camadasDoNo,
    bindEntity,
    unbindEntity,
    alvoDoNo,
    aplicarFormulario,
    save,
    recarregar,
    setViewport,
  };
};
