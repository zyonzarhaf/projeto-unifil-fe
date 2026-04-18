import { Button, Tooltip } from "@mantine/core";
import { IconFilterX } from "@tabler/icons-react";

type ClearFiltersProps = {
  disabled?: boolean;
  onClear: () => void;
};

const ClearFiltersControl = ({ disabled = false, onClear }: ClearFiltersProps) => (
  <Tooltip label="Limpar todos os filtros">
    <Button variant="subtle" onClick={onClear} disabled={disabled}>
      <IconFilterX size={24} />
    </Button>
  </Tooltip>
);

export default ClearFiltersControl;
