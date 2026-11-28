import {
  Alert,
  Avatar,
  Badge,
  Box,
  Button,
  Group,
  Text,
  Tooltip,
} from "@mantine/core";
import {
  IconAlertTriangle,
  IconDeviceFloppy,
  IconRefresh,
} from "@tabler/icons-react";
import {
  Background,
  Controls,
  ReactFlow,
  useReactFlow,
  type Viewport,
} from "@xyflow/react";
import {
  useCallback,
  useRef,
  useState,
  type DragEvent,
  type MouseEvent,
} from "react";

import "@xyflow/react/dist/style.css";

import "./canvas.css";

import { useAuth } from "../../context/useAuth";
import { useCanvasEditor } from "../../hooks/useCanvasEditor";
import { usePermissions } from "../../hooks/usePermissions";

import { CanvasToolbar } from "./CanvasToolbar";
import { CircleNode } from "./CircleNode";
import { corDoParticipante } from "./corDoParticipante";
import { CursoresDoCanvas } from "./CursoresDoCanvas";
import { DiamondNode } from "./DiamondNode";
import { EntidadeDrawer } from "./EntidadeDrawer";
import { entidadesDoCanvas, temFormulario, tiposDoCanvas } from "./entidades";
import { EntityBindDrawer } from "./EntityBindDrawer";
import { FloatingConnectionLine } from "./FloatingConnectionLine";
import { FloatingEdge } from "./FloatingEdge";
import { MenuDeCamadas } from "./MenuDeCamadas";
import { NodeContextMenu } from "./NodeContextMenu";
import { RectangleNode } from "./RectangleNode";
import { TextNode } from "./TextNode";
import type {
  AlvoDoFormulario,
  CanvasEdgeType,
  CanvasEntityType,
  CanvasNodeType,
} from "./types";

type ContextMenuState = {
  nodeId: string;
} | null;

type FormularioAberto = { nodeId: string; alvo: AlvoDoFormulario } | null;

const nodeTypes = {
  rectangle: RectangleNode,
  circle: CircleNode,
  diamond: DiamondNode,
  text: TextNode,
};

const edgeTypes = { floating: FloatingEdge };

const iniciais = (nome: string) =>
  nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0]!.toUpperCase())
    .join("");

// Canvas do projeto da sessão
export const CanvasEditor = () => {
  const { screenToFlowPosition } = useReactFlow<
    CanvasNodeType,
    CanvasEdgeType
  >();
  const { can } = usePermissions();
  const { user } = useAuth();
  const [contextMenu, setContextMenu] = useState<ContextMenuState>(null);
  const [bindDrawerNodeId, setBindDrawerNodeId] = useState<string | null>(null);
  const [formulario, setFormulario] = useState<FormularioAberto>(null);
  // Menu do botão direito, no ponto do clique dentro da área do canvas
  const [menuDeCamadas, setMenuDeCamadas] = useState<{
    nodeId: string;
    x: number;
    y: number;
  } | null>(null);
  const areaDoCanvas = useRef<HTMLDivElement>(null);

  // Salvar o canvas exige projetos.atualizar; cada operação, a permissão da
  // entidade
  const editavel = can("projetos.atualizar");
  // Só as entidades que já têm formulário no canvas
  const pode = (acao: "criar" | "atualizar") =>
    Object.fromEntries(
      tiposDoCanvas.map((tipo) => [
        tipo,
        temFormulario(tipo) &&
          can(`${entidadesDoCanvas[tipo].permissao}.${acao}`),
      ])
    ) as Record<CanvasEntityType, boolean>;
  const podeCriar = pode("criar");
  const podeEditar = pode("atualizar");

  const {
    nodes,
    edges,
    viewport,
    dirty,
    pendentes,
    participantes,
    cursores,
    enviarCursor,
    onNodeDrag,
    conflito,
    loading,
    saving,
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
  } = useCanvasEditor();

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
    setMenuDeCamadas(null);
  }, []);

  const onNodeContextMenu = useCallback(
    (event: MouseEvent, node: { id: string }) => {
      event.preventDefault();
      const area = areaDoCanvas.current?.getBoundingClientRect();
      if (!area) return;

      setContextMenu(null);
      setMenuDeCamadas({
        nodeId: node.id,
        x: event.clientX - area.left,
        y: event.clientY - area.top,
      });
    },
    []
  );

  const onMoveEnd = useCallback(
    (_: unknown, vp: Viewport) => setViewport(vp),
    [setViewport]
  );

  // O cursor vai em coordenadas do canvas: cada um tem o próprio zoom e scroll
  const onMouseMove = useCallback(
    (event: MouseEvent) =>
      enviarCursor(
        screenToFlowPosition({ x: event.clientX, y: event.clientY })
      ),
    [enviarCursor, screenToFlowPosition]
  );

  const onMouseLeave = useCallback(() => enviarCursor(null), [enviarCursor]);

  const abrirFormulario = (nodeId: string, entidade?: CanvasEntityType) => {
    const alvo = alvoDoNo(nodeId, entidade);

    if (alvo) setFormulario({ nodeId, alvo });
    setContextMenu(null);
  };

  if (loading) return null;

  const dadosDoMenu =
    contextMenu && nodes.find((n) => n.id === contextMenu.nodeId)?.data;
  const entidadeDoMenu = dadosDoMenu?.entity_type ?? null;
  // O backend não edita o próprio usuário pelo canvas (reemitiria o token)
  const ehOProprioUsuario =
    entidadeDoMenu === "usuario" && dadosDoMenu?.entity_id === user?.id;

  return (
    <Box>
      {conflito && (
        <Alert
          mb="sm"
          color="yellow"
          icon={<IconAlertTriangle size={18} />}
          title="O canvas mudou"
        >
          <Group justify="space-between" wrap="wrap">
            <Text size="sm">
              {conflito.autor} salvou o canvas enquanto você editava. Recarregar
              descarta as suas alterações.
            </Text>
            <Button
              size="compact-sm"
              variant="outline"
              leftSection={<IconRefresh size={14} />}
              onClick={() => void recarregar()}
            >
              Recarregar
            </Button>
          </Group>
        </Alert>
      )}

      <Group justify="space-between" mb="sm" wrap="wrap">
        <Group gap="xs">
          <Tooltip.Group>
            <Avatar.Group spacing="xs">
              {participantes.map((participante) => (
                <Tooltip key={participante.id} label={participante.nome}>
                  <Avatar
                    size="sm"
                    radius="xl"
                    variant="filled"
                    color={corDoParticipante(participante.id)}
                  >
                    {iniciais(participante.nome)}
                  </Avatar>
                </Tooltip>
              ))}
            </Avatar.Group>
          </Tooltip.Group>
          {participantes.length > 0 && (
            <Text size="sm" c="dimmed">
              {participantes.length === 1
                ? "Só você no canvas"
                : `${participantes.length} pessoas no canvas`}
            </Text>
          )}
        </Group>
        {editavel && (
          <Group gap="sm">
            {pendentes > 0 && (
              <Badge variant="light">
                {pendentes} alteração(ões) de entidades
              </Badge>
            )}
            {dirty && (
              <Text size="sm" c="dimmed">
                Alterações não salvas
              </Text>
            )}
            <Button
              size="compact-sm"
              leftSection={<IconDeviceFloppy size={14} />}
              disabled={!dirty}
              loading={saving}
              onClick={() => void save()}
            >
              Salvar
            </Button>
          </Group>
        )}
      </Group>

      <Box style={{ display: "flex", height: "calc(100vh - 140px)" }}>
        {editavel && <CanvasToolbar />}
        {/* Colado na barra de formas: a borda direita dela faz a divisa */}
        <Box
          ref={areaDoCanvas}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          style={{
            flex: 1,
            position: "relative",
            border: "2px solid var(--app-border)",
            ...(editavel && { borderLeft: 0 }),
          }}
        >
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
            onNodeDrag={onNodeDrag}
            onConnect={onConnect}
            onDragOver={onDragOver}
            {...(editavel && { onDrop, onNodeClick, onNodeContextMenu })}
            // A camada escolhida vale também para o nó selecionado
            elevateNodesOnSelect={false}
            onPaneClick={onPaneClick}
            onMoveEnd={onMoveEnd}
            defaultViewport={viewport}
            fitView={!nodes.length}
            nodesDraggable={editavel}
            nodesConnectable={editavel}
            elementsSelectable={editavel}
            deleteKeyCode={editavel ? ["Delete", "Backspace"] : null}
          >
            <Background />
            <Controls showInteractive={false} />
            <CursoresDoCanvas cursores={cursores} />
          </ReactFlow>
          {menuDeCamadas &&
            nodes.some((n) => n.id === menuDeCamadas.nodeId) && (
              <MenuDeCamadas
                posicao={menuDeCamadas}
                possiveis={camadasDoNo(menuDeCamadas.nodeId)}
                onEscolher={(direcao) => {
                  moverCamada(menuDeCamadas.nodeId, direcao);
                  setMenuDeCamadas(null);
                }}
                onClose={() => setMenuDeCamadas(null)}
              />
            )}
        </Box>
        {/* O nó pode ter sido excluído pelo teclado ou pelo save de outra pessoa */}
        {contextMenu && dadosDoMenu && (
          <NodeContextMenu
            nodeId={contextMenu.nodeId}
            entidade={entidadeDoMenu}
            podeCriar={podeCriar}
            podeEditar={{
              ...podeEditar,
              usuario: podeEditar.usuario && !ehOProprioUsuario,
            }}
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
            onCreate={(entidade) =>
              abrirFormulario(contextMenu.nodeId, entidade)
            }
            onEdit={() => abrirFormulario(contextMenu.nodeId)}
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
      <EntidadeDrawer
        alvo={formulario?.alvo ?? null}
        onClose={() => setFormulario(null)}
        onConfirmar={(resultado) => {
          if (formulario) aplicarFormulario(formulario.nodeId, resultado);
          setFormulario(null);
        }}
      />
    </Box>
  );
};
