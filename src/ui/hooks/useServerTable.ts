import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import type {
  Column,
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  TableOptions,
  VisibilityState,
} from "@tanstack/react-table";
import { useCallback, useEffect, useEffectEvent, useState } from "react";

import type { Pagination } from "@/types";

type Error = {
  status: "error";
  error: unknown;
};

type Pending = {
  status: "pending" 
};

type Success<TData> = {
  status: "success";
  data: TData[];
  paginationData: Pagination | undefined;
};

type FetchState<TData> =
  | Pending
  | Success<TData>
  | Error;

type AdapterResult<TData> = {
  table: TData[];
  pagination: Pagination | undefined;
};

export type PaginationState = {
  pageIndex: number;
  pageSize: number;
};

type Serializer = {
  serializeFilters: (
    filters: ColumnFiltersState,
    fieldMap: Record<string, string>
  ) => Record<string, unknown>;
  serializeSort: (sorting: SortingState) => Record<string, unknown>;
  serializePagination: (
    pagination: PaginationState
  ) => Record<string, unknown>;
};

export type Density =
  | "xs"
  | "sm"
  | "md"
  | "lg";

type UseServerTableOptions<TData, TRaw> = {
  adapter: (
    items: TRaw[],
    pagination: Pagination | undefined
  ) => AdapterResult<TData>;
  columns: ColumnDef<TData, any>[];
  debounceMs?: number;
  fetchFn: (
    params: Record<string, unknown>,
    signal: AbortSignal
  ) => Promise<{ items: TRaw[]; pagination?: Pagination }>;
  fetchMode?: "auto" | "manual";
  fieldMap: Record<string, string>;
  getRowId?: (row: TData, index: number) => string;
  initialState?: {
    columnFilters?: ColumnFiltersState;
    columnVisibility?: VisibilityState;
    density?: Density;
    filtersVisible?: boolean;
    pagination?: PaginationState;
    sorting?: SortingState;
  };
  serializer: Serializer;
  tableOptions?: Partial<
    Omit<
      TableOptions<TData>,
      "data" | "columns" | "getCoreRowModel" | "state"
    >
  >;
};

const densityOrder: Density[] = ["xs", "sm", "md", "lg"];

const useServerTable = <TData, TRaw = unknown>(
  options: UseServerTableOptions<TData, TRaw>
) => {
  const {
    adapter,
    columns,
    debounceMs = 900,
    fetchFn,
    fetchMode = "auto",
    fieldMap,
    getRowId,
    initialState,
    serializer,
    tableOptions,
  } = options;

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(
    initialState?.columnFilters ?? []
  );

  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(
    initialState?.columnVisibility ?? {}
  );

  const [density, setDensity] = useState<Density>(
    initialState?.density ?? "xs"
  );

  const [filtersVisible, setFiltersVisible] = useState(
    initialState?.filtersVisible ?? false
  );

  const [pagination, setPagination] = useState<PaginationState>(
    initialState?.pagination ?? { pageIndex: 0, pageSize: 15 }
  );

  const [sorting, setSorting] = useState<SortingState>(
    initialState?.sorting ?? []
  );

  const [fetchState, setFetchState] = useState<FetchState<TData>>(
    { status: "pending" }
  );

  const [debouncedFilters, setDebouncedFilters] = useState<ColumnFiltersState>(
    columnFilters
  );

  const [debouncedPageSize, setDebouncedPageSize] = useState(
    pagination.pageSize
  );

  const [applyTrigger, setApplyTrigger] = useState(0);

  useEffect(() => {
    const timer = setTimeout(
      () => setDebouncedFilters(columnFilters), debounceMs
    );
    return () => clearTimeout(timer);
  }, [columnFilters, debounceMs]);

  useEffect(() => {
    const timer = setTimeout(
      () => setDebouncedPageSize(pagination.pageSize), debounceMs
    );
    return () => clearTimeout(timer);
  }, [pagination.pageSize, debounceMs]);

  const onFetch = useEffectEvent(async (signal: AbortSignal) => {
    const activeFilters = fetchMode === "auto" 
      ? debouncedFilters 
      : columnFilters;

    const params = {
      ...serializer.serializeFilters(activeFilters, fieldMap),
      ...serializer.serializeSort(sorting),
      ...serializer.serializePagination({
        pageIndex: pagination.pageIndex,
        pageSize: debouncedPageSize,
      }),
    };

    const response = await fetchFn(params, signal);

    return adapter(response.items, response.pagination);
  });

  useEffect(() => {
    if (fetchMode !== "auto") return;

    const controller = new AbortController();

    setFetchState({ status: "pending" });

    const run = async () => {
      try {
        const result = await onFetch(controller.signal);

        setFetchState({
          status: "success",
          data: result.table,
          paginationData: result.pagination,
        });

      } catch (err: unknown) {
        if (!controller.signal.aborted) {
          setFetchState({ status: "error", error: err });
        }
      }
    };

    run();
    return () => controller.abort();
  }, [fetchMode, sorting, pagination.pageIndex, debouncedPageSize, debouncedFilters]);

  useEffect(() => {
    if (fetchMode !== "manual") return;

    const controller = new AbortController();

    setFetchState({ status: "pending" });

    const run = async () => {
      try {
        const result = await onFetch(controller.signal);

        setFetchState({
          status: "success",
          data: result.table,
          paginationData: result.pagination,
        });

      } catch (err: unknown) {
        if (!controller.signal.aborted) {
          setFetchState({ status: "error", error: err });
        }
      }
    };

    run();

    return () => controller.abort();

  }, [fetchMode, applyTrigger, pagination.pageIndex, debouncedPageSize]);

  const cycleDensity = useCallback(() => {
    setDensity((d) => {
      const idx = densityOrder.indexOf(d);
      return densityOrder[(idx + 1) % densityOrder.length]!;
    });
  }, []);

  const toggleFiltersVisibility = useCallback(() => {
    setFiltersVisible((v) => !v);
  }, []);

  const data = fetchState.status === "success" 
    ? fetchState.data 
    : [];

  const error = fetchState.status === "error" 
    ? fetchState.error 
    : null;

  const isError = fetchState.status === "error";
  const isPending = fetchState.status === "pending";

  const paginationData = fetchState.status === "success"
    ? fetchState.paginationData 
    : undefined;


  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    ...(getRowId && { getRowId }),
    manualFiltering: true,
    manualPagination: true,
    manualSorting: true,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    pageCount: paginationData?.lastPage ?? -1,
    state: {
      columnFilters,
      columnVisibility,
      pagination,
      sorting,
    },
    ...tableOptions,
  });

  const canFilter = useCallback(
    (column: Column<TData, unknown>) =>
      column.getCanFilter() && !!column.columnDef.meta?.input,
    []
  );

  const apply = useCallback(() => {
    if (fetchMode === "manual") {
      setApplyTrigger((n) => n + 1);
    }
  }, [fetchMode]);

  return {
    apply,
    canFilter,
    columnFilters,
    cycleDensity,
    data,
    density,
    error,
    filtersVisible,
    isError,
    isPending,
    pagination,
    paginationData,
    sorting,
    table,
    toggleFiltersVisibility,
  };
};

export type ServerTableInstance<TData> = ReturnType<typeof useServerTable<TData>>;

export default useServerTable;
