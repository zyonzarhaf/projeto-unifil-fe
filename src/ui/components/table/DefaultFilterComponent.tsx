import classes from "@/ui/styles/Table.module.css";

import FilterInput from "./FilterInput";

type DefaultFilterComponentProps = {
  value: string;
  onChange: (value: string) => void;
  visible: boolean;
};

const DefaultFilterComponent = ({
  value,
  onChange,
  visible,
}: DefaultFilterComponentProps) => (
  <FilterInput
    value={value}
    onChange={onChange}
    className={
      visible
        ? classes.filterInputVisible ?? ""
        : classes.filterInputHidden ?? ""
    }
  />
);

export default DefaultFilterComponent;
