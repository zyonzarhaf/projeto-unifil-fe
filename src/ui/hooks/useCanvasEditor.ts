import type {
  Edge,
  Node,
  OnConnect,
  OnEdgesChange,
  OnNodesChange,
  Viewport,
} from "@xyflow/react";
import { addEdge, applyEdgeChanges, applyNodeChanges } from "@xyflow/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type {
  CanvasEntityType,
  Etapa,
  Tarefa,
} from "@/core/domain-model/types";
import { canvas as canvasAdapter } from "@/ui/adapters/canvas";

import type {
  CanvasNodeData,
  ResolvedEtapa,
  ResolvedTarefa,
} from "../components/canvas/types";

import { useMetodologia } from "./useMetodologia";

// --- Helpers ---

function resolveEtapa(etapa: Etapa): ResolvedEtapa {
  return {
    descricao: etapa.descricao,
    ordem: etapa.ordem,
    duracao: etapa.duracao,
  };
}

function resolveTarefa(tarefa: Tarefa): ResolvedTarefa {
  return {
    titulo: tarefa.titulo,
    statusDescricao: tarefa.statusDescricao,
    statusCor: null,
    userName: tarefa.usuarioNome,
    prioridade: tarefa.prioridade,
  };
}

function injectEntityData(
  nodes: Node<CanvasNodeData>[],
  etapaMap: Map<number, ResolvedEtapa>,
  tarefaMap: Map<number, ResolvedTarefa>
): Node<CanvasNodeData>[] {
  return nodes.map((node) => {
    const { entity_type, entity_id } = node.data;
    if (!entity_type || !entity_id) {
      // Remove stale entityData if entity was unbound
      if (node.data.entityData) {
        return { ...node, data: { ...node.data, entityData: undefined } };
      }

      return node;
    }

    let entityData: CanvasNodeData["entityData"];
    if (entity_type === "etapa") {
      entityData = etapaMap.get(entity_id);
    } else if (entity_type === "tarefa") {
      entityData = tarefaMap.get(entity_id);
    }

    if (entityData && entityData !== node.data.entityData) {
      return { ...node, data: { ...node.data, entityData } };
    }

    return node;
  });
}

// --- Hook ---

const collectBoundIds = (
  nodes: Node<CanvasNodeData>[],
  entityType: CanvasEntityType
) =>
  nodes
    .filter(
      (node) => node.data.entity_type === entityType && node.data.entity_id
    )
    .map((node) => node.data.entity_id as number)
    .sort((a, b) => a - b);

export const useCanvasEditor = (metodologiaId: string) => {
  const [nodes, setNodes] = useState<Node<CanvasNodeData>[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [viewport, setViewport] = useState<Viewport>({ x: 0, y: 0, zoom: 1 });
  const [dirty, setDirty] = useState(false);

  // Id da metodologia cujo canvas já foi carregado no estado local
  const loadedMetodologiaId = useRef<string | null>(null);

  const etapaIds = useMemo(() => collectBoundIds(nodes, "etapa"), [nodes]);
  const tarefaIds = useMemo(() => collectBoundIds(nodes, "tarefa"), [nodes]);

  const { canvas, etapas, tarefas, saveCanvasMutation } = useMetodologia({
    id: metodologiaId,
    canvas: { enabled: true },
    etapas: {
      enabled: etapaIds.length > 0,
      consulta: { filtros: { id: etapaIds } },
    },
    tarefas: {
      enabled: tarefaIds.length > 0,
      consulta: { filtros: { id: tarefaIds } },
    },
  });

  // --- Load canvas state ---
  useEffect(() => {
    if (!canvas.data || loadedMetodologiaId.current === metodologiaId) return;

    loadedMetodologiaId.current = metodologiaId;
    setNodes(
      canvasAdapter.toRfNodes(canvas.data.nodes) as Node<CanvasNodeData>[]
    );
    setEdges(canvasAdapter.toRfEdges(canvas.data.edges));
    setViewport(canvas.data.viewport);
  }, [canvas.data, metodologiaId]);

  // --- Inject entity data for bound nodes ---
  useEffect(() => {
    const etapaMap = new Map<number, ResolvedEtapa>(
      (etapas.data?.items ?? []).map((etapa) => [etapa.id, resolveEtapa(etapa)])
    );
    const tarefaMap = new Map<number, ResolvedTarefa>(
      (tarefas.data?.items ?? []).map((tarefa) => [
        tarefa.id,
        resolveTarefa(tarefa),
      ])
    );

    if (etapaMap.size === 0 && tarefaMap.size === 0) return;

    setNodes((nds) => injectEntityData(nds, etapaMap, tarefaMap));
  }, [etapas.data, tarefas.data]);

  // --- Node/Edge change handlers ---

  const onNodesChange: OnNodesChange = useCallback((changes) => {
    setNodes((nds) => applyNodeChanges(changes, nds) as Node<CanvasNodeData>[]);
    setDirty(true);
  }, []);

  const onEdgesChange: OnEdgesChange = useCallback((changes) => {
    setEdges((eds) => applyEdgeChanges(changes, eds));
    setDirty(true);
  }, []);

  const onNodesDelete = useCallback((deleted: Node[]) => {
    const deletedIds = new Set(deleted.map((n) => n.id));
    setEdges((eds) =>
      eds.filter((e) => !deletedIds.has(e.source) && !deletedIds.has(e.target))
    );
  }, []);

  const onConnect: OnConnect = useCallback((connection) => {
    setEdges((eds) => addEdge(connection, eds));
    setDirty(true);
  }, []);

  // --- Node operations ---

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
        data: { label: "", rotation: 0, entity_type: null, entity_id: null },
        style,
      };
      setNodes((nds) => [...nds, newNode]);
      setDirty(true);
    },
    []
  );

  const deleteNode = useCallback((nodeId: string) => {
    setNodes((nds) => nds.filter((n) => n.id !== nodeId));
    setEdges((eds) =>
      eds.filter((e) => e.source !== nodeId && e.target !== nodeId)
    );
    setDirty(true);
  }, []);

  const bindEntity = useCallback(
    (nodeId: string, entityType: CanvasEntityType, entityId: number) => {
      setNodes((nds) =>
        nds.map((n) =>
          n.id === nodeId
            ? {
                ...n,
                data: {
                  ...n.data,
                  entity_type: entityType,
                  entity_id: entityId,
                },
              }
            : n
        )
      );
      setDirty(true);
    },
    []
  );

  const unbindEntity = useCallback((nodeId: string) => {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === nodeId
          ? {
              ...n,
              data: {
                ...n.data,
                entity_type: null,
                entity_id: null,
                entityData: undefined,
              },
            }
          : n
      )
    );
    setDirty(true);
  }, []);

  // --- Save ---

  const saveCanvas = saveCanvasMutation.mutateAsync;

  const save = useCallback(async () => {
    await saveCanvas({
      nodes: canvasAdapter.fromRfNodes(nodes),
      edges: canvasAdapter.fromRfEdges(edges),
      viewport,
    });
    setDirty(false);
  }, [nodes, edges, viewport, saveCanvas]);

  return {
    nodes,
    edges,
    viewport,
    dirty,
    loading: canvas.isPending,
    saving: saveCanvasMutation.isPending,
    onNodesChange,
    onEdgesChange,
    onNodesDelete,
    onConnect,
    addNode,
    deleteNode,
    bindEntity,
    unbindEntity,
    save,
    setViewport,
  };
};
