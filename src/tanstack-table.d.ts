import type { RowData } from "@tanstack/react-table";

import type { ColumnInput } from "@/ui/components/table/types";

declare module "@tanstack/react-table" {
  interface ColumnMeta<TData extends RowData, TValue> {
    input?: ColumnInput;
    sortable?: boolean;
    align?: "left" | "right" | "center";
  }
}
