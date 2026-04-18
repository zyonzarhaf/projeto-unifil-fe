import { Button, Tooltip } from "@mantine/core";
import { IconMenu, IconMenu2 } from "@tabler/icons-react";

type DensityToggleProps<T> = {
  density: T;
  compact?: T[];
  onToggle: () => void;
};

const DensityToggleControl = <T,>({ 
  density, 
  compact = [], 
  onToggle,
}: DensityToggleProps<T>) => (
  <Tooltip label="Aumentar/diminuir densidade">
    <Button variant="subtle" onClick={onToggle}>
      {compact.includes(density) 
        ? <IconMenu size={24} /> 
        : <IconMenu2 size={24} />}
    </Button>
  </Tooltip>
);

export default DensityToggleControl;
