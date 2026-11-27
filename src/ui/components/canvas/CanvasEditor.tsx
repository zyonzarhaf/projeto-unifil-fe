import { Box } from "@mantine/core";
import {
  Background,
  Controls,
  ReactFlow,
  useReactFlow,
  type Viewport,
} from "@xyflow/react";
import { useCallback, useState, type DragEvent, type MouseEvent } from "react";

import "@xyflow/react/dist/style.css";

import "./canvas.css";

import { useCanvasEditor } from "../../hooks/useCanvasEditor";

import { CanvasToolbar } from "./CanvasToolbar";
import { CircleNode } from "./CircleNode";
import { DiamondNode } from "./DiamondNode";
import { EntityBindDrawer } from "./EntityBindDrawer";
import { FloatingConnectionLine } from "./FloatingConnectionLine";
import { FloatingEdge } from "./FloatingEdge";
import { NodeContextMenu } from "./NodeContextMenu";
import { RectangleNode } from "./RectangleNode";
import { TextNode } from "./TextNode";
import type { CanvasEdgeType, CanvasNodeType } from "./types";

type CanvasEditorProps = {
  metodologiaId: string;
};

type ContextMenuState = {
  nodeId: string;
} | null;

const nodeTypes = {
  rectangle: RectangleNode,
  circle: CircleNode,
  diamond: DiamondNode,
  text: TextNode,
};

const edgeTypes = { floating: FloatingEdge };

export const CanvasEditor = ({ metodologiaId }: CanvasEditorProps) => {
  const { screenToFlowPosition } = useReactFlow<
    CanvasNodeType,
    CanvasEdgeType
  >();
  const [contextMenu, setContextMenu] = useState<ContextMenuState>(null);
  const [bindDrawerNodeId, setBindDrawerNodeId] = useState<string | null>(null);

  const {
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
  } = useCanvasEditor(metodologiaId);

  const onDragOver = useCallback((event: DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData("application/reactflow-type");
      if (!type) return;

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      addNode(type, position);
    },
    [addNode, screenToFlowPosition]
  );

  const onNodeClick = useCallback(
    (_event: MouseEvent, node: { id: string }) => {
      setContextMenu({ nodeId: node.id });
    },
    []
  );

  const onPaneClick = useCallback(() => {
    setContextMenu(null);
  }, []);

  const onMoveEnd = useCallback(
    (_: unknown, vp: Viewport) => setViewport(vp),
    [setViewport]
  );

  if (loading) return null;

  return (
    <Box style={{ display: "flex", height: "calc(100vh - 140px)", gap: 12 }}>
      <CanvasToolbar />
      <Box style={{ flex: 1, position: "relative" }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          defaultEdgeOptions={{ type: "floating" }}
          connectionLineComponent={FloatingConnectionLine}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodesDelete={onNodesDelete}
          onConnect={onConnect}
          onDragOver={onDragOver}
          onDrop={onDrop}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          onMoveEnd={onMoveEnd}
          defaultViewport={viewport}
          fitView={!nodes.length}
          deleteKeyCode={["Delete", "Backspace"]}
        >
          <Background />
          <Controls />
        </ReactFlow>
      </Box>
      {contextMenu && (
        <NodeContextMenu
          nodeId={contextMenu.nodeId}
          hasBind={
            !!nodes.find((n) => n.id === contextMenu.nodeId)?.data.entity_type
          }
          dirty={dirty}
          saving={saving}
          onClose={() => setContextMenu(null)}
          onDelete={() => {
            deleteNode(contextMenu.nodeId);
            setContextMenu(null);
          }}
          onBind={() => {
            setBindDrawerNodeId(contextMenu.nodeId);
            setContextMenu(null);
          }}
          onUnbind={() => {
            unbindEntity(contextMenu.nodeId);
            setContextMenu(null);
          }}
          onSave={save}
        />
      )}
      <EntityBindDrawer
        opened={!!bindDrawerNodeId}
        onClose={() => setBindDrawerNodeId(null)}
        onBind={(entityType, entityId) => {
          if (bindDrawerNodeId) {
            bindEntity(bindDrawerNodeId, entityType, entityId);
            setBindDrawerNodeId(null);
          }
        }}
      />
    </Box>
  );
};
