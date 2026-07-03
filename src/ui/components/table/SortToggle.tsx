import { UnstyledButton } from "@mantine/core";
import {
  IconArrowsSort,
  IconSortAscending,
  IconSortDescending,
} from "@tabler/icons-react";

type SortToggleProps = {
  sorted: false | "asc" | "desc";
  onToggle: () => void;
};

const SortToggle = ({ sorted, onToggle }: SortToggleProps) => (
  <UnstyledButton onClick={onToggle} display="flex">
    {sorted === "asc" 
      ? <IconSortAscending size={16} />
      : sorted === "desc" 
        ? <IconSortDescending size={16} />
        : <IconArrowsSort size={16} />}
  </UnstyledButton>
);

export default SortToggle;
