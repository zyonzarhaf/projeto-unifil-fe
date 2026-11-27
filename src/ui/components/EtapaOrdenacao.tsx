import { ActionIcon, Badge, Group, Paper, Stack, Text } from "@mantine/core";
import { IconArrowDown, IconArrowUp, IconTrash } from "@tabler/icons-react";

import type { EtapaOrdenacaoViewModel } from "@/ui/presenters/EtapaOrdenacaoPresenter";

type Props = {
  itens: EtapaOrdenacaoViewModel["itens"];
  onMove: (de: number, para: number) => void;
  // Tira um rascunho da lista; etapas gravadas não são removidas aqui
  onRemover: (chave: string) => void;
};

export const EtapaOrdenacao = ({ itens, onMove, onRemover }: Props) => (
  <Stack gap="xs">
    {itens.map((item, index) => (
      <Paper
        key={item.chave}
        p="sm"
        {...(item.tipo === "atual" && { bg: "var(--app-surface-selected)" })}
        {...(item.tipo === "rascunho" && {
          style: { borderStyle: "dashed" },
        })}
      >
        <Group justify="space-between" wrap="nowrap">
          <Group gap="md" wrap="nowrap">
            <Text fw={700} c="dimmed" w={30}>
              {index + 1}
            </Text>
            <div>
              <Group gap="xs">
                <Text fw={item.tipo === "atual" ? 700 : 500}>
                  {item.descricao}
                </Text>
                {item.tipo === "rascunho" && (
                  <Badge size="xs" variant="light">
                    Rascunho
                  </Badge>
                )}
              </Group>
              {item.detalhe && (
                <Text size="sm" c="dimmed">
                  {item.detalhe}
                </Text>
              )}
            </div>
          </Group>
          <Group gap="xs" wrap="nowrap">
            <ActionIcon
              variant="subtle"
              aria-label="Mover para cima"
              disabled={index === 0}
              onClick={() => onMove(index, index - 1)}
            >
              <IconArrowUp size={16} />
            </ActionIcon>
            <ActionIcon
              variant="subtle"
              aria-label="Mover para baixo"
              disabled={index === itens.length - 1}
              onClick={() => onMove(index, index + 1)}
            >
              <IconArrowDown size={16} />
            </ActionIcon>
            {item.tipo === "rascunho" && (
              <ActionIcon
                variant="subtle"
                color="red"
                aria-label="Remover rascunho"
                title="Remover rascunho"
                onClick={() => onRemover(item.chave)}
              >
                <IconTrash size={16} />
              </ActionIcon>
            )}
          </Group>
        </Group>
      </Paper>
    ))}
  </Stack>
);
