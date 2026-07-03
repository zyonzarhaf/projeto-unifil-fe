import { Group, ThemeIcon, Title } from "@mantine/core";
import { IconFolderOpen } from "@tabler/icons-react";

import type { ProjetoCtx } from "../../domain-model";

import CtxPicker from "./CtxPicker";

type ProjetoCtxListProps = {
  projetos: ProjetoCtx[];
  currentProjetoId: number | undefined;
  onSelect: (id: number) => void;
};

const ProjetoCtxList = ({ projetos, currentProjetoId, onSelect }: ProjetoCtxListProps) => (
  <CtxPicker
    items={projetos}
    currentId={currentProjetoId}
    onSelect={onSelect}
    renderItem={(projeto) => (
      <Group align="center" gap="sm">
        <ThemeIcon size="lg" variant="light">
          <IconFolderOpen size={24} />
        </ThemeIcon>
        <Title order={5}>{projeto.titulo ?? `Projeto #${projeto.id}`}</Title>
      </Group>
    )}
  />
);

export default ProjetoCtxList;
