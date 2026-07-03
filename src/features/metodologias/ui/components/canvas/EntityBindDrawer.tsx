import { Button, Drawer, Group, Select, Stack, TextInput } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";
import { useCallback, useState } from "react";

import { useService } from "@/ui/context";

import type { CanvasEntityType } from "../../../domain-model";

type EntityBindDrawerProps = {
  opened: boolean;
  onClose: () => void;
  onBind: (entityType: CanvasEntityType, entityId: number) => void;
};

const ENTITY_OPTIONS = [
  { value: "etapa", label: "Etapa" },
  { value: "tarefa", label: "Tarefa" },
];

const EntityBindDrawer = ({ opened, onClose, onBind }: EntityBindDrawerProps) => {
  const etapaService = useService("etapaService");
  const tarefaService = useService("tarefaService");

  const [entityType, setEntityType] = useState<CanvasEntityType | null>(null);
  const [search, setSearch] = useState("");
  const [results, setResults] = useState<{ id: number; label: string }[]>([]);
  const [searching, setSearching] = useState(false);

  const handleSearch = useCallback(async () => {
    if (!entityType || !search.trim()) return;
    setSearching(true);
    try {
      if (entityType === "etapa") {
        const response = await etapaService.findEtapas({ search });
        setResults(
          response.items.map((item) => ({
            id: item.id,
            label: (item as Record<string, unknown>).descricao as string ?? `Etapa #${item.id}`,
          }))
        );
      } else if (entityType === "tarefa") {
        const response = await tarefaService.findTarefas({ search });
        setResults(
          response.items.map((item) => ({
            id: item.id,
            label: (item as Record<string, unknown>).titulo as string ?? `Tarefa #${item.id}`,
          }))
        );
      }
    } finally {
      setSearching(false);
    }
  }, [entityType, search, etapaService, tarefaService]);

  const handleSelect = useCallback(
    (entityId: number) => {
      if (!entityType) return;
      onBind(entityType, entityId);
      onClose();
      setEntityType(null);
      setSearch("");
      setResults([]);
    },
    [entityType, onBind, onClose]
  );

  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      title="Associar a Entidade"
      position="right"
      size="sm"
    >
      <Stack gap="md">
        <Select
          label="Tipo de entidade"
          placeholder="Selecione"
          data={ENTITY_OPTIONS}
          value={entityType}
          onChange={(val) => setEntityType(val as CanvasEntityType)}
        />
        {entityType && (
          <>
            <TextInput
              label="Buscar"
              placeholder="Digite para buscar..."
              rightSection={<IconSearch size={14} />}
              value={search}
              onChange={(e) => setSearch(e.currentTarget.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <Button
              variant="light"
              onClick={handleSearch}
              loading={searching}
              disabled={!search.trim()}
            >
              Buscar
            </Button>
            <Stack gap="xs">
              {results.map((item) => (
                <Group key={item.id} justify="space-between">
                  <span>{item.label}</span>
                  <Button
                    size="compact-xs"
                    variant="light"
                    onClick={() => handleSelect(item.id)}
                  >
                    Associar
                  </Button>
                </Group>
              ))}
            </Stack>
          </>
        )}
      </Stack>
    </Drawer>
  );
};

export default EntityBindDrawer;
