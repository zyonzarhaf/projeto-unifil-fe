import type { Edge, Node, OnConnect, OnEdgesChange, OnNodesChange, Viewport } from "@xyflow/react";
import { addEdge, applyEdgeChanges, applyNodeChanges } from "@xyflow/react";
import { useCallback, useEffect, useState } from "react";

import { useService } from "@/ui/context";

import type { CanvasEntityType } from "../../domain-model";
import CanvasMapper from "../../infrastructure/CanvasMapper";

const useCanvasEditor = (metodologiaId: string) => {
  const canvasService = useService("canvasService");

  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [viewport, setViewport] = useState<Viewport>({ x: 0, y: 0, zoom: 1 });
  const [dirty, setDirty] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const state = await canvasService.getCanvas(Number(metodologiaId));
        setNodes(CanvasMapper.toRfNodes(state.nodes));
        setEdges(CanvasMapper.toRfEdges(state.edges));
        setViewport(state.viewport);
      } catch {
        // empty canvas
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [metodologiaId, canvasService]);

  const onNodesChange: OnNodesChange = useCallback((changes) => {
    setNodes((nds) => applyNodeChanges(changes, nds));
    setDirty(true);
  }, []);

  const onEdgesChange: OnEdgesChange = useCallback((changes) => {
    setEdges((eds) => applyEdgeChanges(changes, eds));
    setDirty(true);
  }, []);

  const onConnect: OnConnect = useCallback((connection) => {
    setEdges((eds) => addEdge(connection, eds));
    setDirty(true);
  }, []);

  const addNode = useCallback(
    (type: string, position: { x: number; y: number }) => {
      const id = `node_${Date.now()}`;
      const newNode: Node = {
        id,
        type,
        position,
        data: { label: "", entity_type: null, entity_id: null },
        style: {
          border: "1px solid var(--mantine-color-default-border)",
          backgroundColor: "var(--mantine-color-body)",
        },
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
    },
    []
  );

  const unbindEntity = useCallback((nodeId: string) => {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === nodeId
          ? { ...n, data: { ...n.data, entity_type: null, entity_id: null } }
          : n
      )
    );
    setDirty(true);
  }, []);

  const save = useCallback(async () => {
    setSaving(true);
    try {
      const domainNodes = CanvasMapper.fromRfNodes(nodes);
      const domainEdges = CanvasMapper.fromRfEdges(edges);
      await canvasService.saveCanvas(Number(metodologiaId), {
        nodes: domainNodes,
        edges: domainEdges,
        viewport,
      });
      setDirty(false);
    } finally {
      setSaving(false);
    }
  }, [nodes, edges, viewport, metodologiaId, canvasService]);

  return {
    nodes,
    edges,
    viewport,
    dirty,
    loading,
    saving,
    onNodesChange,
    onEdgesChange,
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
