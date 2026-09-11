import type { Edge, Node, OnConnect, OnEdgesChange, OnNodesChange, Viewport } from "@xyflow/react";
import { addEdge, applyEdgeChanges, applyNodeChanges } from "@xyflow/react";
import { useCallback, useEffect, useRef, useState } from "react";

import type { Etapa, Tarefa } from "@/domain-model";
import { useDIContainer } from "@/ui/context";

import type { CanvasEntityType } from "../../domain-model";
import CanvasMapper from "../../infrastructure/CanvasMapper";
import type { CanvasNodeData, ResolvedEtapa, ResolvedTarefa } from "../components/canvas/types";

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

const useCanvasEditor = (metodologiaId: string) => {
  const canvasRepository = useDIContainer("canvasRepository");
  const etapaRepository = useDIContainer("etapaRepository");
  const tarefaRepository = useDIContainer("tarefaRepository");

  const [nodes, setNodes] = useState<Node<CanvasNodeData>[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [viewport, setViewport] = useState<Viewport>({ x: 0, y: 0, zoom: 1 });
  const [dirty, setDirty] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Track whether entity data needs refreshing
  const entityFetchNeeded = useRef(false);

  // --- Fetch entity data for all bound nodes ---
  const fetchEntityData = useCallback(
    async (currentNodes: Node<CanvasNodeData>[]) => {
      const etapaIds: number[] = [];
      const tarefaIds: number[] = [];

      for (const node of currentNodes) {
        const { entity_type, entity_id } = node.data;
        if (!entity_type || !entity_id) continue;
        if (entity_type === "etapa") etapaIds.push(entity_id);
        if (entity_type === "tarefa") tarefaIds.push(entity_id);
      }

      if (etapaIds.length === 0 && tarefaIds.length === 0) return;

      const etapaMap = new Map<number, ResolvedEtapa>();
      const tarefaMap = new Map<number, ResolvedTarefa>();

      const promises: Promise<void>[] = [];

      if (etapaIds.length > 0) {
        promises.push(
          etapaRepository
            .findEtapas({ "filter[id]": etapaIds.join(",") })
            .then((res) => {
              for (const etapa of res.items) {
                etapaMap.set(etapa.id, resolveEtapa(etapa));
              }
            })
            .catch(() => {})
        );
      }

      if (tarefaIds.length > 0) {
        promises.push(
          tarefaRepository
            .findTarefas({ "filter[id]": tarefaIds.join(",") })
            .then((res) => {
              for (const tarefa of res.items) {
                tarefaMap.set(tarefa.id, resolveTarefa(tarefa));
              }
            })
            .catch(() => {})
        );
      }

      await Promise.all(promises);

      setNodes((nds) =>
        injectEntityData(nds as Node<CanvasNodeData>[], etapaMap, tarefaMap)
      );
    },
    [etapaRepository, tarefaRepository]
  );

  // --- Load canvas state ---
  useEffect(() => {
    const load = async () => {
      try {
        const state = await canvasRepository.getCanvas(Number(metodologiaId));
        const loadedNodes = CanvasMapper.toRfNodes(state.nodes) as Node<CanvasNodeData>[];
        setNodes(loadedNodes);
        setEdges(CanvasMapper.toRfEdges(state.edges));
        setViewport(state.viewport);
        // Fetch entity data after nodes are loaded
        await fetchEntityData(loadedNodes);
      } catch {
        // empty canvas
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [metodologiaId, canvasRepository, fetchEntityData]);

  // --- Re-fetch entity data when bindings change ---
  useEffect(() => {
    if (entityFetchNeeded.current) {
      entityFetchNeeded.current = false;
      fetchEntityData(nodes);
    }
  }, [nodes, fetchEntityData]);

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
    setEdges((eds) => eds.filter((e) => e.source !== nodeId && e.target !== nodeId));
    setDirty(true);
  }, []);

  const bindEntity = useCallback(
    (nodeId: string, entityType: CanvasEntityType, entityId: number) => {
      setNodes((nds) =>
        nds.map((n) =>
          n.id === nodeId
            ? { ...n, data: { ...n.data, entity_type: entityType, entity_id: entityId } }
            : n
        )
      );
      setDirty(true);
      entityFetchNeeded.current = true;
    },
    []
  );

  const unbindEntity = useCallback((nodeId: string) => {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === nodeId
          ? { ...n, data: { ...n.data, entity_type: null, entity_id: null, entityData: undefined } }
          : n
      )
    );
    setDirty(true);
  }, []);

  // --- Save ---

  const save = useCallback(async () => {
    setSaving(true);
    try {
      const domainNodes = CanvasMapper.fromRfNodes(nodes);
      const domainEdges = CanvasMapper.fromRfEdges(edges);
      await canvasRepository.saveCanvas(Number(metodologiaId), {
        nodes: domainNodes,
        edges: domainEdges,
        viewport,
      });
      setDirty(false);
    } finally {
      setSaving(false);
    }
  }, [nodes, edges, viewport, metodologiaId, canvasRepository]);

  return {
    nodes,
    edges,
    viewport,
    dirty,
    loading,
    saving,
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

export default useCanvasEditor;
