import type { Node } from "@xyflow/react";

export type DirecaoDaCamada = "frente" | "topo" | "tras" | "fundo";

// A camada é a posição na lista: o React Flow desenha os nós na ordem dela, e
// a lista é salva assim no canvas
type Caixa = { x: number; y: number; largura: number; altura: number };

const numero = (valor: unknown) => (typeof valor === "number" ? valor : 0);

const caixaDo = (node: Node): Caixa => ({
  x: node.position.x,
  y: node.position.y,
  largura: node.measured?.width ?? numero(node.style?.width),
  altura: node.measured?.height ?? numero(node.style?.height),
});

const sobrepoe = (a: Node, b: Node) => {
  const ca = caixaDo(a);
  const cb = caixaDo(b);

  return (
    ca.x < cb.x + cb.largura &&
    cb.x < ca.x + ca.largura &&
    ca.y < cb.y + cb.altura &&
    cb.y < ca.y + ca.altura
  );
};

// Vizinho que o nó cruza ao subir ou descer um passo: o próximo, acima ou
// abaixo, que se sobrepõe a ele. Trocar com um nó longe não mudaria nada na tela
const vizinhoSobreposto = (nodes: Node[], indice: number, sentido: 1 | -1) => {
  for (let k = indice + sentido; k >= 0 && k < nodes.length; k += sentido) {
    if (sobrepoe(nodes[indice]!, nodes[k]!)) return k;
  }

  return -1;
};

// O que faz efeito para o nó agora; o menu desabilita o resto
export const camadasPossiveis = (
  nodes: Node[],
  nodeId: string
): Record<DirecaoDaCamada, boolean> => {
  const i = nodes.findIndex((n) => n.id === nodeId);

  return {
    frente: i >= 0 && vizinhoSobreposto(nodes, i, 1) !== -1,
    topo: i >= 0 && i < nodes.length - 1,
    tras: i >= 0 && vizinhoSobreposto(nodes, i, -1) !== -1,
    fundo: i > 0,
  };
};

export const mudarCamada = <T extends Node>(
  nodes: T[],
  nodeId: string,
  direcao: DirecaoDaCamada
): T[] => {
  const i = nodes.findIndex((n) => n.id === nodeId);
  if (i < 0) return nodes;

  const vizinho =
    direcao === "frente"
      ? vizinhoSobreposto(nodes, i, 1)
      : direcao === "tras"
        ? vizinhoSobreposto(nodes, i, -1)
        : null;

  if (vizinho === -1) return nodes;

  const node = nodes[i]!;
  const resto = nodes.filter((_, k) => k !== i);

  // Índices em resto: sem o nó, quem estava depois dele recua uma posição
  const destino = {
    topo: resto.length,
    fundo: 0,
    // Logo acima do vizinho, que em resto está em vizinho - 1
    frente: vizinho!,
    // Logo abaixo do vizinho, que em resto continua em vizinho
    tras: vizinho!,
  }[direcao];

  return [...resto.slice(0, destino), node, ...resto.slice(destino)];
};
