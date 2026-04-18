import type { ColumnHelper, RowData } from "./types";

export const createColumnHelper = <TData extends RowData>(): ColumnHelper<TData> => {
  return {
    accessor: (accessorKey, column) => {
      return {
        ...column,
        accessorKey,
      };
    },
    display: (column) => {
      return {
        ...column,
      }
    },
  };
};
