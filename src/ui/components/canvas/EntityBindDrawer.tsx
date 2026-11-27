import { Drawer, Select, Stack } from "@mantine/core";
import { useCallback, useState } from "react";

import { InfiniteSelect } from "@/ui/components/InfiniteSelect";
import { useCanvas } from "@/ui/hooks/useCanvas";
import { CanvasEntidadesPresenter } from "@/ui/presenters/CanvasEntidadesPresenter";
import { toInfiniteScroll } from "@/ui/utils/toInfiniteScroll";

import { entidadesDoCanvas, tiposDoCanvas } from "./entidades";
import type { CanvasEntityType } from "./types";

type EntityBindDrawerProps = {
  opened: boolean;
  onClose: () => void;
  onBind: (entityType: CanvasEntityType, entityId: number) => void;
};

const opcoesDeTipo = tiposDoCanvas.map((tipo) => ({
  value: tipo,
  label: entidadesDoCanvas[tipo].rotulo,
}));

export const EntityBindDrawer = ({
  opened,
  onClose,
  onBind,
}: EntityBindDrawerProps) => {
  const [entityType, setEntityType] = useState<CanvasEntityType | null>(null);
  const [termo, setTermo] = useState("");
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);

  const { busca } = useCanvas({ busca: { entidade: entityType, termo } });
  const { opcoes } = CanvasEntidadesPresenter({
    listas: busca.lista ? [busca.lista] : [],
  });

  const limpar = useCallback(() => {
    setEntityType(null);
    setSelectedEntityId(null);
    setTermo("");
  }, []);

  const handleEntitySelect = (val: string | null) => {
    setSelectedEntityId(val);

    if (!entityType || !val) return;
    onBind(entityType, Number(val));
    onClose();
    limpar();
  };

  return (
    <Drawer
      opened={opened}
      onClose={() => {
        onClose();
        limpar();
      }}
      title="Associar a Entidade"
      position="right"
      size="sm"
    >
      <Stack gap="md">
        <Select
          label="Tipo de entidade"
          placeholder="Selecione"
          data={opcoesDeTipo}
          value={entityType}
          onChange={(val) => {
            setEntityType(val as CanvasEntityType | null);
            setSelectedEntityId(null);
            setTermo("");
          }}
        />
        {entityType && (
          <InfiniteSelect
            key={entityType}
            label={entidadesDoCanvas[entityType].rotulo}
            placeholder="Buscar..."
            data={opcoes}
            value={selectedEntityId}
            onChange={handleEntitySelect}
            onSearchChange={setTermo}
            infiniteScroll={toInfiniteScroll(busca)}
          />
        )}
      </Stack>
    </Drawer>
  );
};
