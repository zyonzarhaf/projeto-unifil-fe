import { Drawer, Select, Stack } from "@mantine/core";
import { useCallback, useState } from "react";

import type { CanvasEntityType } from "@/core/domain-model/types";
import { InfiniteSelect } from "@/ui/components/InfiniteSelect";
import { useMetodologia } from "@/ui/hooks/useMetodologia";
import { toInfiniteScroll } from "@/ui/utils/toInfiniteScroll";

type EntityBindDrawerProps = {
  opened: boolean;
  onClose: () => void;
  onBind: (entityType: CanvasEntityType, entityId: number) => void;
};

const ENTITY_OPTIONS = [
  { value: "etapa", label: "Etapa" },
  { value: "tarefa", label: "Tarefa" },
];

export const EntityBindDrawer = ({
  opened,
  onClose,
  onBind,
}: EntityBindDrawerProps) => {
  const [entityType, setEntityType] = useState<CanvasEntityType | null>(null);
  const [searchEtapas, setSearchEtapas] = useState("");
  const [searchTarefas, setSearchTarefas] = useState("");
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);

  const { etapasInfinite, tarefasInfinite } = useMetodologia({
    etapasInfinite: {
      enabled: entityType === "etapa",
      consulta: { filtros: { descricao: searchEtapas || undefined } },
    },
    tarefasInfinite: {
      enabled: entityType === "tarefa",
      consulta: { filtros: { titulo: searchTarefas || undefined } },
    },
  });

  const etapaOptions = etapasInfinite.data.map((etapa) => ({
    value: String(etapa.id),
    label: etapa.descricao ?? `Etapa #${etapa.id}`,
  }));

  const tarefaOptions = tarefasInfinite.data.map((tarefa) => ({
    value: String(tarefa.id),
    label: tarefa.titulo ?? `Tarefa #${tarefa.id}`,
  }));

  const handleEntityTypeChange = useCallback((val: string | null) => {
    setEntityType(val as CanvasEntityType | null);
    setSelectedEntityId(null);
    setSearchEtapas("");
    setSearchTarefas("");
  }, []);

  const handleEntitySelect = useCallback(
    (val: string | null) => {
      setSelectedEntityId(val);

      if (!entityType || !val) return;
      onBind(entityType, Number(val));
      onClose();
      setEntityType(null);
      setSelectedEntityId(null);
      setSearchEtapas("");
      setSearchTarefas("");
    },
    [entityType, onBind, onClose]
  );

  const handleClose = useCallback(() => {
    onClose();
    setEntityType(null);
    setSelectedEntityId(null);
    setSearchEtapas("");
    setSearchTarefas("");
  }, [onClose]);

  return (
    <Drawer
      opened={opened}
      onClose={handleClose}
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
          onChange={handleEntityTypeChange}
        />
        {entityType === "etapa" && (
          <InfiniteSelect
            label="Etapa"
            placeholder="Buscar etapa..."
            data={etapaOptions}
            value={selectedEntityId}
            onChange={handleEntitySelect}
            onSearchChange={setSearchEtapas}
            infiniteScroll={toInfiniteScroll(etapasInfinite)}
          />
        )}
        {entityType === "tarefa" && (
          <InfiniteSelect
            label="Tarefa"
            placeholder="Buscar tarefa..."
            data={tarefaOptions}
            value={selectedEntityId}
            onChange={handleEntitySelect}
            onSearchChange={setSearchTarefas}
            infiniteScroll={toInfiniteScroll(tarefasInfinite)}
          />
        )}
      </Stack>
    </Drawer>
  );
};
