import { isAccessorColumn } from "../utils";

import { createCell } from "./cell";
import type { Row, RowData, Table } from "./types";

export const createRow = <TData extends RowData>(
  table: Table<TData>,
  original: TData,
  index: number,
  getRowId?: (originalRow: TData, index: number) => string,
): Row<TData> => {
  const row = {} as Row<TData>;

  const id = getRowId ? getRowId(original, index) : String(index);
  const valuesCache: Record<string, unknown> = {};

  const coreInstance: Row<TData> = {
    id,
    original,

    getValue: <TValue>(columnId: string): TValue => {
      if (columnId in valuesCache) return valuesCache[columnId] as TValue;
      const column = table.getColumn(columnId);
      if (!column) return undefined as TValue;
      const def = column.columnDef;
      const value = isAccessorColumn(def)
        ? (original as any)[def.accessorKey]
        : undefined;
      valuesCache[columnId] = value;
      return value as TValue;
    },

    getAllCells: () => {
      return table.getAllColumns().map(column => createCell(table, row, column));
    },

    getVisibleCells: () => {
      return table
        .getAllColumns()
        .filter(column => column.getIsVisible())
        .map(column => createCell(table, row, column));
    },

    getCanSelect: () => {
      return true;
    },

    getIsSelected: () => {
      return table.getState().rowSelection[id] ?? false;
    },

    toggleSelected: value => {
      const next = value ?? !row.getIsSelected();
      table.setRowSelection(old => ({ ...old, [id]: next }));
    },

    getToggleSelectedHandler: () => {
      return (event: unknown) => {
        row.toggleSelected(
          ((event as MouseEvent).target as HTMLInputElement)?.checked,
        );
      };
    },
  };

  Object.assign(row, coreInstance);

  return row;
};
