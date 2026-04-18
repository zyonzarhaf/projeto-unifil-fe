import { isAccessorColumn } from "../utils";

import type { Column, ColumnDef, RowData, SortDirection, Table } from "./types";

export const createColumn = <TData extends RowData>(
  table: Table<TData>,
  columnDef: ColumnDef<TData>,
): Column<TData> => {
  const column = {} as Column<TData>;

  const id = isAccessorColumn(columnDef)
    ? columnDef.id ?? String(columnDef.accessorKey)
    : columnDef.id;

  const accessor = isAccessorColumn(columnDef);
  const filterVisibilityKey = `${id}ColumnFilterVisible`;

  const coreInstance: Column<TData> = {
    id,
    columnDef,

    getCanFilter: () => {
      return accessor ? columnDef.enableColumnFilter ?? true : false;
    },

    getIsFiltered: () => {
      const value = (table.getState() as Record<string, unknown>)[id];
      return value != null && value !== "";
    },

    getFilterValue: () => {
      return (table.getState() as Record<string, unknown>)[id];
    },

    setFilterValue: updater => {
      table.setState(old => ({
        ...old,
        [id]: typeof updater === "function"
          ? updater((old as Record<string, unknown>)[id])
          : updater,
      }));
    },

    getCanHide: () => {
      return true;
    },

    getIsVisible: () => {
      return table.getState().visibleColumns.includes(id);
    },

    toggleVisibility: value => {
      const next = value ?? !column.getIsVisible();
      table.setState(old => ({
        ...old,
        visibleColumns: next
          ? [...old.visibleColumns, id]
          : old.visibleColumns.filter(columnId => columnId !== id),
      }));
    },

    getToggleVisibilityHandler: () => {
      return (event: unknown) => {
        column.toggleVisibility(
          ((event as MouseEvent).target as HTMLInputElement).checked,
        );
      };
    },

    getCanSort: () => {
      return accessor ? columnDef.enableSorting ?? true : false;
    },

    getIsSorted: (): false | SortDirection => {
      const { sortBy, sortOrder } = table.getState().sort;
      if (sortBy !== id || !sortOrder) return false;
      return sortOrder as SortDirection;
    },

    clearSorting: () => {
      table.setSorting({ sortBy: "", sortOrder: "" });
    },

    toggleSorting: desc => {
      if (!column.getCanSort()) return;
      const isSorted = column.getIsSorted();
      const nextDesc = desc ?? (isSorted === "asc" ? true : false);
      table.setSorting({ sortBy: id, sortOrder: nextDesc ? "desc" : "asc" });
    },

    getToggleSortingHandler: () => {
      if (!column.getCanSort()) return undefined;
      return (event: unknown) => {
        (event as any).persist?.();
        column.toggleSorting();
      };
    },

    getIsFilterVisible: () => {
      return (table.getState() as Record<string, unknown>)[filterVisibilityKey] !== false;
    },

    toggleFilterVisibility: value => {
      const next = value ?? !column.getIsFilterVisible();
      table.setState(old => ({ ...old, [filterVisibilityKey]: next }));
    },
  };

  Object.assign(column, coreInstance);

  return column;
};
