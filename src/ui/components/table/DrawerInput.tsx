import { Select, TextInput } from "@mantine/core";
import type { Column } from "@tanstack/react-table";

import DateInput from "./DateInput";

type DrawerInputProps<TData> = {
  column: Column<TData, unknown>;
};

const DrawerInput = <TData,>({ column }: DrawerInputProps<TData>) => {
  const input = column.columnDef.meta?.input;
  const label = (column.columnDef.header as string) ?? column.id;

  if (!input) return null;

  switch (input.type) {
    case "date":
      return (
        <DateInput
          label={label}
          value={String(column.getFilterValue() ?? "")}
          onChange={(val) => column.setFilterValue(val)}
        />
      );
    case "dateTime":
      return (
        <DateInput
          datetime
          label={label}
          value={String(column.getFilterValue() ?? "")}
          onChange={(val) => column.setFilterValue(val)}
        />
      );
    case "select":
      return (
        <Select
          label={label}
          placeholder={`Selecionar ${label.toLowerCase()}...`}
          clearable
          data={input.options}
          value={(column.getFilterValue() as string) ?? null}
          onChange={(value) => column.setFilterValue(value ?? "")}
        />
      );
    case "text":
    default:
      return (
        <TextInput
          label={label}
          placeholder={`Filtrar ${label.toLowerCase()}...`}
          value={String(column.getFilterValue() ?? "")}
          onChange={(e) => column.setFilterValue(e.currentTarget.value)}
        />
      );
  }
};

export default DrawerInput;
