import { TextInput } from "@mantine/core";

type FilterInputProps = {
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

const FilterInput = ({ value, onChange, className = "" }: FilterInputProps) => (
  <TextInput
    variant="unstyled"
    className={className}
    value={value}
    onChange={e => onChange(e.target.value)}
  />
);

export default FilterInput;
