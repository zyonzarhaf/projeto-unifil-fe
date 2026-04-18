import {
  parseAsArrayOf,
  parseAsBoolean,
  parseAsInteger,
  parseAsString,
} from "nuqs";

import { parseAsRowSelection, parseAsSort } from "@/ui/utils/parsers";

import { functionalUpdate, resolveInitialState } from "../utils";

import { createColumn } from "./column";
import { createRow } from "./row";
import type {
  DensityState,
  RowData,
  RowModel,
  Table,
  TableOptions,
} from "./types";

export const createTable = <TData extends RowData>(
  options: TableOptions<TData>,
): Table<TData> => {
  const table = {} as Table<TData>;

  let rowModelCache: RowModel<TData> | null = null;

  const columns = options.columns.map(
    def => createColumn(table, def)
  );

  const columnsById = Object.fromEntries(
    columns.map(column => [column.id, column])
  );

  const initialState = resolveInitialState<TData>(
    columns.map(column => column.id),
    options.initialState,
  );

  const filterableColumns = columns.filter(column => column.getCanFilter());

  const parsers: Record<string, any> = {
    sort: parseAsSort.withDefault(initialState.sort),
    pageIndex: parseAsInteger.withDefault(initialState.pageIndex),
    pageSize: parseAsInteger.withDefault(initialState.pageSize),
    visibleColumns: parseAsArrayOf(parseAsString, ",").withDefault(
      initialState.visibleColumns,
    ),
    density: parseAsString.withDefault(initialState.density),
    rowSelection: parseAsRowSelection.withDefault(initialState.rowSelection),
  };

  for (const column of filterableColumns) {
    parsers[column.id] = parseAsString.withDefault("");
    parsers[`${column.id}ColumnFilterVisible`] = parseAsBoolean.withDefault(true);
  }

  const buildRowModel = (): RowModel<TData> => {
    const rows = table.options.data.map((datum, index) =>
      createRow(
        table,
        datum,
        index,
        table.options.getRowId
      ),
    );
    return {
      rows,
      rowsById: Object.fromEntries(
        rows.map(row => [row.id, row])
      ),
    };
  };

  const coreInstance: Table<TData> = {
    options,
    initialState,
    parsers,

    setOptions: updater => {
      const prevData = table.options.data;
      table.options = functionalUpdate(updater, table.options);
      if (table.options.data !== prevData) {
        rowModelCache = null;
      }
    },

    getState: () => {
      return table.options.state;
    },

    setState: updater => {
      const next = functionalUpdate(updater, table.getState());
      table.options.onStateChange(next);
    },

    resetState: () => {
      table.setState(table.initialState);
    },

    getAllColumns: () => {
      return columns;
    },

    getColumn: id => {
      return columnsById[id];
    },

    getRowModel: () => {
      if (!rowModelCache) rowModelCache = buildRowModel();
      return rowModelCache;
    },

    getRow: id => {
      const row = table.getRowModel().rowsById[id];
      if (!row) throw new Error(`getRow: row with id '${id}' not found.`);
      return row;
    },

    // Column visibility

    getAllColumnsVisible: () => {
      return columns.every(column => column.getIsVisible());
    },

    getVisibleColumns: () => {
      return columns.filter(column => column.getIsVisible());
    },

    getIsSomeColumnsVisible: () => {
      return columns.some(column => column.getIsVisible());
    },

    getIsSomeColumnsFiltered: () => {
      return columns.some(column => column.getIsFiltered());
    },

    setColumnVisibility: updater => {
      table.setState(old => ({
        ...old,
        visibleColumns: functionalUpdate(updater, old.visibleColumns),
      }));
    },

    toggleAllColumnVisibility: value => {
      const next = value ?? !table.getAllColumnsVisible();
      table.setColumnVisibility(next ? columns.map(column => column.id) : []);
    },

    resetColumnVisibility: () => {
      table.setColumnVisibility(table.initialState.visibleColumns);
    },

    getToggleAllColumnsVisibilityHandler: () => {
      return (event: unknown) => {
        table.toggleAllColumnVisibility(
          ((event as MouseEvent).target as HTMLInputElement)?.checked,
        );
      };
    },

    // Row selection

    getIsAllRowsSelected: () => {
      return table.getRowModel().rows.every(row => row.getIsSelected());
    },

    getIsAllPageRowsSelected: () => {
      return table.getIsAllRowsSelected();
    },

    getIsSomeRowsSelected: () => {
      return table.getRowModel().rows.some(row => row.getIsSelected());
    },

    getIsSomePageRowsSelected: () => {
      return table.getIsSomeRowsSelected();
    },

    getSelectedRowModel: () => {
      const all = table.getRowModel();
      const selected = all.rows.filter(row => row.getIsSelected());
      return {
        rows: selected,
        rowsById: Object.fromEntries(
          selected.map(row => [row.id, row])
        ),
      };
    },

    setRowSelection: updater => {
      table.setState(old => ({
        ...old,
        rowSelection: functionalUpdate(updater, old.rowSelection),
      }));
    },

    toggleAllRowsSelected: value => {
      const next = value ?? !table.getIsAllRowsSelected();
      table.setRowSelection(Object.fromEntries(
        table.getRowModel().rows.map(row => [row.id, next])
      ));
    },

    toggleAllPageRowsSelected: value => {
      table.toggleAllRowsSelected(value);
    },

    resetRowSelection: () => {
      table.setRowSelection({});
    },

    getPreSelectedRowModel: () => {
      return table.getRowModel();
    },

    getToggleAllRowsSelectedHandler: () => {
      return (event: unknown) => {
        table.toggleAllRowsSelected(
          ((event as MouseEvent).target as HTMLInputElement).checked,
        );
      };
    },

    getToggleAllPageRowsSelectedHandler: () => {
      return (event: unknown) => {
        table.toggleAllPageRowsSelected(
          ((event as MouseEvent).target as HTMLInputElement).checked,
        );
      };
    },

    // Column filters

    resetColumnFilters: () => {
      const filterKeys = columns
        .filter(column => column.getCanFilter())
        .map(column => column.id);
      
      table.setState(old => {
        const next = { ...old };
        for (const key of filterKeys) {
          (next as Record<string, unknown>)[key] = "";
        }
        return next;
      });
    },

    // Sorting

    setSorting: updater => {
      table.setState(old => ({
        ...old,
        sort: functionalUpdate(updater, old.sort),
      }));
    },

    resetSorting: () => {
      table.setSorting(table.initialState.sort);
    },

    // Pagination

    getPageSize: () => {
      return table.getState().pageSize;
    },

    setPageIndex: updater => {
      table.setState(old => ({
        ...old,
        pageIndex: functionalUpdate(updater, old.pageIndex),
      }));
    },

    setPageSize: updater => {
      table.setState(old => ({
        ...old,
        pageSize: functionalUpdate(updater, old.pageSize),
      }));
    },

    resetPageIndex: () => {
      table.setPageIndex(table.initialState.pageIndex);
    },

    resetPageSize: () => {
      table.setPageSize(table.initialState.pageSize);
    },

    // Column filter visibility

    getIsAllColumnFiltersVisible: () => {
      return columns.filter(column => column
        .getCanFilter())
        .every(column => column.getIsFilterVisible());
    },

    getIsSomeColumnFiltersVisible: () => {
      return columns.filter(column => column
        .getCanFilter())
        .some(column => column.getIsFilterVisible());
    },

    toggleAllColumnFiltersVisibility: value => {
      const next = value ?? !table.getIsAllColumnFiltersVisible();

      const filterKeys = columns
        .filter(column => column.getCanFilter())
        .map(column => column.id);
      
      table.setState(old => {
        const patch = { ...old };
        for (const key of filterKeys) {
          (patch as Record<string, unknown>)[`${key}ColumnFilterVisible`] = next;
        }
        return patch;
      });
    },

    resetColumnFilterVisibility: () => {
      const filterKeys = columns
        .filter(column => column.getCanFilter())
        .map(column => column.id);

      table.setState(old => {
        const patch = { ...old };
        for (const key of filterKeys) {
          (patch as Record<string, unknown>)[`${key}ColumnFilterVisible`] = true;
        }
        return patch;
      });
    },

    // Density

    getDensity: () => {
      return table.getState().density;
    },

    setDensity: updater => {
      table.setState(old => ({
        ...old,
        density: functionalUpdate(updater, old.density),
      }));
    },

    cycleDensity: () => {
      const densities: DensityState[] = ["xs", "sm", "md", "lg"];
      const current = table.getDensity();
      const index = densities.indexOf(current);
      const next = densities[(index + 1) % densities.length] ?? "xs";
      table.setDensity(next);
    },

    resetDensity: () => {
      table.setDensity(table.initialState.density);
    },
  };

  Object.assign(table, coreInstance);

  return table;
};
