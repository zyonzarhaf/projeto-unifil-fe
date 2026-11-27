import { Badge, Text } from "@mantine/core";

import { entidadesDoCanvas } from "./entidades";
import type { CanvasEntityType, ResolvedEntidade } from "./types";

type Props = {
  tipo: CanvasEntityType;
  dados: ResolvedEntidade;
  // Formas pequenas (círculo, losango) não mostram o detalhe
  compacto?: boolean | undefined;
};

// Projeto, metodologia, status, papel e usuário vinculados ao nó
export const EntidadeDoNo = ({ tipo, dados, compacto = false }: Props) => (
  <>
    <Badge size="xs" variant="light">
      {entidadesDoCanvas[tipo].rotulo}
    </Badge>
    <Text size={compacto ? "10px" : "xs"} fw={600} ta="center" lineClamp={2}>
      {dados.titulo}
    </Text>
    {dados.detalhe && !compacto && (
      <Text size="10px" c="dimmed" ta="center" lineClamp={1}>
        {dados.detalhe}
      </Text>
    )}
  </>
);
