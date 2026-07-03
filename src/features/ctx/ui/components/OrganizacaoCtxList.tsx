import { Box, Group, Text, ThemeIcon, Title } from "@mantine/core";
import { IconBuilding } from "@tabler/icons-react";

import type { OrganizacaoCtx } from "../../domain-model";
import { OrganizacaoCtxCardAdapter } from "../adapters";

import CtxPicker from "./CtxPicker";

type OrganizacaoCtxListProps = {
  organizacoes: OrganizacaoCtx[];
  currentOrganizacaoId: number | undefined;
  onSelect: (id: number) => void;
};

const OrganizacaoCtxList = ({ organizacoes, currentOrganizacaoId, onSelect }: OrganizacaoCtxListProps) => (
  <CtxPicker
    items={organizacoes}
    currentId={currentOrganizacaoId}
    onSelect={onSelect}
    renderItem={(org) => {
      const { card } = OrganizacaoCtxCardAdapter({ organizacao: org });
      return (
        <Group align="center" gap="sm">
          <ThemeIcon size="lg" variant="light">
            <IconBuilding size={24} />
          </ThemeIcon>
          <Box>
            <Title order={5}>{card.nome}</Title>
            {card.role !== "N/a" && (
              <Text size="sm" c="dimmed">{card.role}</Text>
            )}
          </Box>
        </Group>
      );
    }}
  />
);

export default OrganizacaoCtxList;
