/**
 * Core table state properties.
 */
type TableStateBase = {
  sort: RowSortingState;
  pageIndex: number;
  pageSize: number;
  visibleColumns: string[];
  density: DensityState;
  rowSelection: RowSelectionState;
};

/**
 * Column filter values keyed by column ID.
 */
type ColumnFiltersState<TData extends RowData> = {
  [K in keyof TData & string]: string;
};

/**
 * Column filter visibility flags keyed by `{columnId}ColumnFilterVisible`.
 */
type ColumnFiltersVisibilityState<TData extends RowData> = {
  [K in keyof TData & string as `${K}ColumnFilterVisible`]: boolean;
};

/**
 * State updater - either a new value or a function receiving the old value.
 */
export type Updater<TState> = TState | ((old: TState) => TState);

/**
 * Getter function with optional type narrowing.
 */
export type Getter<TValue> = <TTValue = TValue>() => NoInfer<TTValue>;

/**
 * Data source type. Can be anything.
 */
export type RowData = any;

/**
 * Cell renderer - either a string or a render function.
 */
export type RenderCell<TProps extends object> =
  | string 
  | ((props: TProps) => any);

/**
 * Base column definition with common properties.
 */
export type ColumnDefBase<TData, TValue = unknown> = {
  cell?: RenderCell<CellContext<TData, TValue>>;
  header: string;
  meta?: any;
};

/**
 * Column definition for data columns with an accessor key.
 */
export type AccessorColumnDef<
  TData,
  TValue = unknown
> = ColumnDefBase<TData, TValue> & {
  id?: string;
  accessorKey: keyof TData & string;
  enableColumnFilter?: boolean;
  enableSorting?: boolean;
};

/**
 * Column definition for display-only columns (actions, etc).
 */
export type DisplayColumnDef<TData> = ColumnDefBase<TData> & {
  id: string;
  header?: string;
};

/**
 * Union of accessor and display column definitions.
 */
export type ColumnDef<TRow, TValue = unknown> =
  | AccessorColumnDef<TRow, TValue>
  | DisplayColumnDef<TRow>;

/**
 * Sort direction.
 */
export type SortDirection = "asc" | "desc";

/**
 * Column instance with state and methods.
 */
export type Column<TData extends RowData, TValue = unknown> = {
  /**
   * Unique identifier for the column, derived from `accessorKey` or explicit `id`. 
   */
  id: string;
  /**
   * The original column definition object used to create this column.
   */
  columnDef: ColumnDef<TData, TValue>;
  /**
   * Returns whether this column supports filtering (accessor columns only).
   */
  getCanFilter: () => boolean;
  /**
   * Returns whether this column currently has an active filter value.
   */
  getIsFiltered: () => boolean;
  /**
   * Returns the current filter value applied to this column.
   */
  getFilterValue: () => unknown;
  /**
   * Sets or updates the filter value for this column.
   */
  setFilterValue: (updater: Updater<any>) => void;
  /**
   * Returns whether this column can be hidden by the user.
   */
  getCanHide: () => boolean;
  /**
   * Returns whether this column is currently visible.
   */
  getIsVisible: () => boolean;
  /**
   * Toggles column visibility. Pass a value to force, or omit to invert current state.
   */
  toggleVisibility: (value?: boolean) => void;
  /**
   * Returns an event handler that toggles column visibility, for binding to a checkbox.
   */
  getToggleVisibilityHandler: () => (event: unknown) => void;
  /**
   * Returns whether this column supports sorting (accessor columns only).
   */
  getCanSort: () => boolean;
  /**
   * Returns the current sort direction ("asc" | "desc") or false if not sorted.
   */
  getIsSorted: () => false | SortDirection;
  /**
   * Removes this column from the table's sorting state.
   */
  clearSorting: () => void;
  /**
   * Toggles this column's sorting state.
   */
  toggleSorting: (desc?: boolean) => void;
  /**
   * Returns an event handler that toggles sorting, for binding to a column header.
   */
  getToggleSortingHandler: () => ((event: unknown) => void) | undefined;
  /**
   * Returns whether this column's filter input is currently visible.
   */
  getIsFilterVisible: () => boolean;
  /**
   * Toggles the filter input visibility. Pass a value to force, or omit to invert.
   */
  toggleFilterVisibility: (value?: boolean) => void;
};

/**
 * Row instance with data and methods.
 */
export type Row<TData extends RowData> = {
  /**
   * Unique identifier for the row, derived from its index in the data array.
   */
  id: string;
  /**
   * The original data object this row represents.
   */
  original: TData;
  /**
   * Returns all cells for this row, one per column (including hidden columns).
   */
  getAllCells: () => Cell<TData, unknown>[];
  /**
   * Returns the value for a given column id, with caching for repeated access.
   */
  getValue: <TValue>(id: string) => TValue;
  /**
   * Returns only the cells whose columns are currently visible.
   */
  getVisibleCells: () => Cell<TData, unknown>[];
  /**
   * Returns whether this row can be selected.
   */
  getCanSelect: () => boolean;
  /**
   * Returns whether this row is currently selected.
   */
  getIsSelected: () => boolean;
  /**
   * Toggles row selection. Pass a value to force, or omit to invert current state.
   */
  toggleSelected: (value?: boolean) => void;
  /**
   * Returns an event handler that toggles row selection, for binding to a checkbox.
   */
  getToggleSelectedHandler: () => (event: unknown) => void;
};

/**
 * Collection of rows with lookup by ID.
 */
export type RowModel<TData extends RowData> = {
  rows: Row<TData>[];
  rowsById: Record<string, Row<TData>>;
};

/**
 * Context passed to cell renderers.
 */
export type CellContext<TData extends RowData, TValue> = {
  cell: Cell<TData, TValue>;
  column: Column<TData, TValue>;
  row: Row<TData>;
  table: Table<TData>;
  getValue: Getter<TValue>;
};

/**
 * Cell instance linking row and column.
 */
export type Cell<TData extends RowData, TValue> = {
  /**
   * Unique identifier for the cell, formatted as `{rowId}_{columnId}`.
   */
  id: string;
  /**
   * The column this cell belongs to.
   */
  column: Column<TData, TValue>;
  /**
   * The row this cell belongs to.
   */
  row: Row<TData>;
  /**
   * Returns the full cell context object (cell, column, row, table, getValue).
   */
  getContext: () => CellContext<TData, TValue>;
  /**
   * Returns the resolved value for this cell from its row and column.
   */
  getValue: CellContext<TData, TValue>['getValue']
};

/**
 * Helper for creating column definitions with type inference.
 */
export type ColumnHelper<TData extends RowData> = {
  accessor: <TAccessor extends keyof TData & string>(
    accessorKey: TAccessor,
    column: Omit<AccessorColumnDef<TData, TData[TAccessor]>, "accessorKey">,
  ) => AccessorColumnDef<TData, TData[TAccessor]>;
  display: (
    column: DisplayColumnDef<TData>,
  ) => DisplayColumnDef<TData>;
};

/**
 * Table row density options.
 */
export type DensityState = "xs" | "sm" | "md" | "lg";

/**
 * Sorting state with column and direction.
 */
export type RowSortingState = { sortBy: string; sortOrder: "asc" | "desc" | "" };

/**
 * Row selection state keyed by row ID.
 */
export type RowSelectionState = Record<string, boolean>;

/**
 * Full table state including filters.
 */
export type TableState<TData extends RowData> =
  TableStateBase &
  ColumnFiltersState<TData> &
  ColumnFiltersVisibilityState<TData>;

/**
 * Table instance with all state and methods.
 */
export type Table<TData extends RowData> = {
  getAllColumns: () => Column<TData, unknown>[];
  getVisibleColumns: () => Column<TData, unknown>[];
  getColumn: (id: string) => Column<TData, unknown> | undefined;
  getRow: (id: string) => Row<TData>;
  getRowModel: () => RowModel<TData>;
  getState: () => TableState<TData>;
  setState: (updater: Updater<TableState<TData>>) => void;
  resetState: () => void;
  initialState: TableState<TData>;
  parsers: Record<string, any>;
  options: TableOptions<TData>;
  setOptions: (updater: Updater<TableOptions<TData>>) => void;
  getAllColumnsVisible: () => boolean;
  getIsSomeColumnsVisible: () => boolean;
  getIsSomeColumnsFiltered: () => boolean;
  setColumnVisibility: (updater: Updater<string[]>) => void;
  toggleAllColumnVisibility: (value?: boolean) => void;
  resetColumnVisibility: () => void;
  getToggleAllColumnsVisibilityHandler: () => (event: unknown) => void;
  getIsAllPageRowsSelected: () => boolean;
  getIsAllRowsSelected: () => boolean;
  getIsSomePageRowsSelected: () => boolean;
  getIsSomeRowsSelected: () => boolean;
  getSelectedRowModel: () => RowModel<TData>;
  setRowSelection: (updater: Updater<RowSelectionState>) => void;
  toggleAllPageRowsSelected: (value?: boolean) => void;
  toggleAllRowsSelected: (value?: boolean) => void;
  resetRowSelection: () => void;
  getPreSelectedRowModel: () => RowModel<TData>;
  getToggleAllRowsSelectedHandler: () => (event: unknown) => void;
  getToggleAllPageRowsSelectedHandler: () => (event: unknown) => void;
  resetColumnFilters: () => void;
  setSorting: (updater: Updater<RowSortingState>) => void;
  resetSorting: () => void;
  getPageSize: () => number;
  setPageIndex: (updater: Updater<number>) => void;
  setPageSize: (updater: Updater<number>) => void;
  resetPageIndex: () => void;
  resetPageSize: () => void;
  getIsAllColumnFiltersVisible: () => boolean;
  getIsSomeColumnFiltersVisible: () => boolean;
  toggleAllColumnFiltersVisibility: (value?: boolean) => void;
  resetColumnFilterVisibility: () => void;
  getDensity: () => DensityState;
  setDensity: (updater: Updater<DensityState>) => void;
  cycleDensity: () => void;
  resetDensity: () => void;
};

/**
 * Options for useTableWithNuqs hook.
 */
export type UseTableOptions<TData extends RowData> = {
  columns: ColumnDef<TData>[];
  data: TData[];
  initialState?: Partial<TableState<TData>>;
  getRowId?: (originalRow: TData, index: number) => string;
  meta?: Record<string, unknown>;
};

/**
 * Internal table options including state management.
 */
export type TableOptions<TData extends RowData> = {
  columns: ColumnDef<TData>[];
  data: TData[];
  state: TableState<TData>;
  onStateChange: (state: TableState<TData>) => void;
  initialState?: Partial<TableState<TData>>;
  getRowId?: (originalRow: TData, index: number) => string;
  meta?: Record<string, unknown>;
}
