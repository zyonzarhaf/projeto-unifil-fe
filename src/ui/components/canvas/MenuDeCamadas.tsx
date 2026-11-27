import { Menu } from "@mantine/core";
import {
  IconArrowBarToDown,
  IconArrowBarToUp,
  IconArrowDown,
  IconArrowUp,
} from "@tabler/icons-react";

import type { DirecaoDaCamada } from "./camadas";

type Props = {
  // Ponto do clique, relativo à área do canvas
  posicao: { x: number; y: number };
  possiveis: Record<DirecaoDaCamada, boolean>;
  onEscolher: (direcao: DirecaoDaCamada) => void;
  onClose: () => void;
};

const opcoes = [
  { direcao: "frente", rotulo: "Trazer para a frente", icone: IconArrowUp },
  { direcao: "topo", rotulo: "Trazer para o topo", icone: IconArrowBarToUp },
  { direcao: "tras", rotulo: "Enviar para trás", icone: IconArrowDown },
  {
    direcao: "fundo",
    rotulo: "Enviar para o fundo",
    icone: IconArrowBarToDown,
  },
] as const;

// Menu do botão direito sobre um nó: ordem de sobreposição
export const MenuDeCamadas = ({
  posicao,
  possiveis,
  onEscolher,
  onClose,
}: Props) => (
  <Menu
    opened
    onChange={(aberto) => !aberto && onClose()}
    position="bottom-start"
    withinPortal={false}
  >
    <Menu.Target>
      {/* Alvo invisível no ponto do clique */}
      <div
        style={{
          position: "absolute",
          left: posicao.x,
          top: posicao.y,
          width: 1,
          height: 1,
        }}
      />
    </Menu.Target>
    <Menu.Dropdown>
      <Menu.Label>Camada</Menu.Label>
      {opcoes.map(({ direcao, rotulo, icone: Icone }) => (
        <Menu.Item
          key={direcao}
          leftSection={<Icone size={14} />}
          disabled={!possiveis[direcao]}
          onClick={() => onEscolher(direcao)}
        >
          {rotulo}
        </Menu.Item>
      ))}
    </Menu.Dropdown>
  </Menu>
);
