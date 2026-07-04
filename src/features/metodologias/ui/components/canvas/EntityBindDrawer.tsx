import { Drawer, Select, Stack } from "@mantine/core";
import { useCallback, useState } from "react";

import { useEtapaService } from "@/features/etapas/ui/hooks";
import { useTarefaService } from "@/features/tarefas/ui/hooks";
import InfiniteSelect from "@/ui/components/InfiniteSelect";
import toInfiniteScroll from "@/ui/utils/toInfiniteScroll";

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
  const [entityType, setEntityType] = useState<CanvasEntityType | null>(null);
  const [searchEtapas, setSearchEtapas] = useState("");
  const [searchTarefas, setSearchTarefas] = useState("");
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);

  const { etapasInfinite } = useEtapaService({
    etapasInfinite: {
      enabled: entityType === "etapa",
      params: searchEtapas ? { "filter[descricao]": searchEtapas } : {},
    },
  });

  const { tarefasInfinite } = useTarefaService({
    tarefasInfinite: {
      enabled: entityType === "tarefa",
      params: searchTarefas ? { "filter[titulo]": searchTarefas } : {},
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

export default EntityBindDrawer;
