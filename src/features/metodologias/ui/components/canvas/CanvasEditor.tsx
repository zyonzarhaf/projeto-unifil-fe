import { Box, Button, Group } from "@mantine/core";
import { IconDeviceFloppy } from "@tabler/icons-react";
import { Background, Controls, MiniMap, ReactFlow, type Viewport } from "@xyflow/react";
import { useCallback, useMemo, useRef, useState, type DragEvent, type MouseEvent } from "react";

import "@xyflow/react/dist/style.css";

import "./canvas.css";

import useCanvasEditor from "../../hooks/useCanvasEditor";

import CanvasToolbar from "./CanvasToolbar";
import CircleNode from "./CircleNode";
import DiamondNode from "./DiamondNode";
import EntityBindDrawer from "./EntityBindDrawer";
import FloatingConnectionLine from "./FloatingConnectionLine";
import FloatingEdge from "./FloatingEdge";
import NodeContextMenu from "./NodeContextMenu";
import RectangleNode from "./RectangleNode";
import TextNode from "./TextNode";

type CanvasEditorProps = {
  metodologiaId: string;
};

type ContextMenuState = {
  nodeId: string;
  x: number;
  y: number;
} | null;

const CanvasEditor = ({ metodologiaId }: CanvasEditorProps) => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const reactFlowInstance = useRef<any>(null);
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
    onConnect,
    addNode,
    deleteNode,
    bindEntity,
    unbindEntity,
    save,
    setViewport,
  } = useCanvasEditor(metodologiaId);

  const nodeTypes = useMemo(
    () => ({
      rectangle: RectangleNode,
      circle: CircleNode,
      diamond: DiamondNode,
      text: TextNode,
    }),
    []
  );

  const edgeTypes = useMemo(() => ({ floating: FloatingEdge }), []);

  const onDragOver = useCallback((event: DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData("application/reactflow-type");
      if (!type || !reactFlowInstance.current) return;

      const bounds = reactFlowWrapper.current?.getBoundingClientRect();
      if (!bounds) return;

      const position = reactFlowInstance.current.screenToFlowPosition({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      addNode(type, position);
    },
    [addNode]
  );

  const onNodeContextMenu = useCallback(
    (event: MouseEvent, node: { id: string }) => {
      event.preventDefault();
      setContextMenu({ nodeId: node.id, x: event.clientX, y: event.clientY });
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
      <Box style={{ flex: 1, position: "relative" }} ref={reactFlowWrapper}>
        <Group pos="absolute" top={10} right={10} style={{ zIndex: 5 }}>
          <Button
            size="compact-sm"
            leftSection={<IconDeviceFloppy size={16} />}
            disabled={!dirty}
            loading={saving}
            onClick={save}
          >
            Salvar
          </Button>
        </Group>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          defaultEdgeOptions={{ type: "floating" }}
          connectionLineComponent={FloatingConnectionLine}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDragOver={onDragOver}
          onDrop={onDrop}
          onNodeContextMenu={onNodeContextMenu}
          onPaneClick={onPaneClick}
          onMoveEnd={onMoveEnd}
          onInit={(instance) => {
            reactFlowInstance.current = instance;
          }}
          defaultViewport={viewport}
          fitView={!nodes.length}
          deleteKeyCode="Delete"
        >
          <Background />
          <Controls />
          <MiniMap />
        </ReactFlow>
        {contextMenu && (
          <NodeContextMenu
            nodeId={contextMenu.nodeId}
            x={contextMenu.x}
            y={contextMenu.y}
            hasBind={
              !!nodes.find((n) => n.id === contextMenu.nodeId)?.data.entity_type
            }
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
          />
        )}
      </Box>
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

export default CanvasEditor;
