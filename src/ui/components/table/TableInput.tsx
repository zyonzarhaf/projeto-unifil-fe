import { TextInput } from "@mantine/core";
import type { Column } from "@tanstack/react-table";

import DateInput from "./DateInput";

type TableInputProps<TData> = {
  column: Column<TData, unknown>;
  className: string;
};

const TableInput = <TData,>({ column, className }: TableInputProps<TData>) => {
  const input = column.columnDef.meta?.input;

  if (!input) return null;

  switch (input.type) {
    case "date":
      return (
        <DateInput
          compact
          value={String(column.getFilterValue() ?? "")}
          onChange={(val) => column.setFilterValue(val)}
          className={className}
        />
      );
    case "dateTime":
      return (
        <DateInput
          compact
          datetime
          value={String(column.getFilterValue() ?? "")}
          onChange={(val) => column.setFilterValue(val)}
          className={className}
        />
      );
    case "text":
    default:
      return (
        <TextInput
          variant="unstyled"
          className={className}
          value={String(column.getFilterValue() ?? "")}
          onChange={(e) => column.setFilterValue(e.currentTarget.value)}
        />
      );
  }
};

export default TableInput;
