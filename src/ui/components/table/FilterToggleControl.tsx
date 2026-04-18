import { Button, Tooltip } from "@mantine/core";
import { IconFilter, IconFilterOff } from "@tabler/icons-react";

type FilterToggleProps = {
  visible: boolean;
  onToggle: () => void;
};

const FilterToggleControl = ({ visible, onToggle }: FilterToggleProps) => (
  <Tooltip label="Mostrar/esconder filtros">
    <Button variant="subtle" onClick={onToggle}>
      {visible ? <IconFilter size={24} /> : <IconFilterOff size={24} />}
    </Button>
  </Tooltip>
);

export default FilterToggleControl;
