import { Box } from "@mantine/core";
import { useViewport, ViewportPortal } from "@xyflow/react";
import { memo } from "react";

import { corDoParticipante } from "./corDoParticipante";

type Cursor = { id: number; nome: string; ponto: { x: number; y: number } };

type Props = { cursores: Cursor[] };

// Cursores dos outros participantes, no ponto do canvas em que estão. O
// tamanho não acompanha o zoom
const CursoresDoCanvasBase = ({ cursores }: Props) => {
  const { zoom } = useViewport();

  return (
    <ViewportPortal>
      {cursores.map(({ id, nome, ponto }) => {
        const cor = corDoParticipante(id);

        return (
          <Box
            key={id}
            style={{
              position: "absolute",
              transform: `translate(${ponto.x}px, ${ponto.y}px) scale(${1 / zoom})`,
              transformOrigin: "0 0",
              pointerEvents: "none",
              zIndex: 1000,
              transition: "transform 60ms linear",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
              <path
                d="M1 1 L1 15 L5 11 L8 17 L10.5 16 L7.5 10 L13 10 Z"
                fill={cor}
                stroke="white"
                strokeWidth="1"
              />
            </svg>
            <Box
              px={6}
              py={2}
              ml={12}
              style={{
                background: cor,
                color: "white",
                fontSize: 11,
                fontWeight: 700,
                whiteSpace: "nowrap",
                width: "max-content",
              }}
            >
              {nome}
            </Box>
          </Box>
        );
      })}
    </ViewportPortal>
  );
};

export const CursoresDoCanvas = memo(CursoresDoCanvasBase);
