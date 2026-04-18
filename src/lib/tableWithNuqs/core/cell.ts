import type { Cell, Column, Row, RowData, Table } from "./types";

export const createCell = <TData extends RowData, TValue>(
  table: Table<TData>,
  row: Row<TData>,
  column: Column<TData, TValue>,
): Cell<TData, TValue> => {
  const cell = {} as Cell<TData, TValue>;

  const coreInstance: Cell<TData, TValue> = {
    id: `${row.id}_${column.id}`,
    column,
    row,

    getValue: () => {
      return row.getValue(column.id);
    },

    getContext: () => {
      return {
        cell,
        column,
        row,
        table,
        getValue: cell.getValue,
      };
    },
  };

  Object.assign(cell, coreInstance);

  return cell;
};
