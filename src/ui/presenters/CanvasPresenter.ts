import type {
  CanvasNodeOutputDto,
  CanvasOutputDto,
} from "@/core/application-services/types";

type Props = {
  canvas: CanvasOutputDto;
};

const toNo = (node: CanvasNodeOutputDto) => {
  // As demais chaves de data voltam intactas ao salvar
  const { label, rotation, ...dados } = node.data;

  return {
    id: node.id,
    tipo: node.type ?? "rectangle",
    posicao: node.position ?? { x: 0, y: 0 },
    largura: node.width,
    altura: node.height,
    estilo: node.style ?? {},
    rotulo: typeof label === "string" ? label : "",
    rotacao: typeof rotation === "number" ? rotation : 0,
    entidade:
      node.entityType && node.entityId
        ? { tipo: node.entityType, id: node.entityId }
        : null,
    dados,
  };
};

export const CanvasPresenter = ({ canvas }: Props) => ({
  nos: canvas.nodes.map(toNo),
  arestas: canvas.edges.map((edge) => ({
    id: edge.id,
    origem: edge.source,
    destino: edge.target,
  })),
  viewport: canvas.viewport,
});

export type CanvasViewModel = ReturnType<typeof CanvasPresenter>;
