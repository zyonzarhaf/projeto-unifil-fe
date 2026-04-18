import type {
  AccessorColumnDef,
  Cell,
  ColumnDef,
  RowData,
  TableState,
  Updater 
} from "./core/types";

export const functionalUpdate = <T>(
  updater: Updater<T>,
  old: T
): T => typeof updater === "function" 
    ? (updater as (old: T) => T)(old) 
    : updater;

export const isAccessorColumn = <TData extends RowData>(
  def: ColumnDef<TData>,
): def is AccessorColumnDef<TData> => "accessorKey" in def;

export const renderCell = <TData extends RowData, TValue>(
  cell: Cell<TData, TValue>,
) => {
  const cellDef = cell.column.columnDef.cell;
  return typeof cellDef === "function" 
    ? cellDef(cell.getContext()) 
    : cell.getValue();
};

export const resolveInitialState = <TData extends RowData>(
  columnIds: string[],
  overrides?: Partial<TableState<TData>>,
): TableState<TData> => ({
  sort: { sortBy: "", sortOrder: "" },
  pageIndex: 1,
  pageSize: 15,
  visibleColumns: columnIds,
  density: "xs",
  rowSelection: {},
  ...overrides,
} as TableState<TData>);

