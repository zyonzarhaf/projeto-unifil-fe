import { useQueryStates } from "nuqs";
import { useState } from "react";

import { createTable } from "./core/table";
import type { RowData, TableState, UseTableOptions } from "./core/types";

const useTableWithNuqs = <TData extends RowData>(options: UseTableOptions<TData>) => {
  const [tableRef] = useState(() => ({
    current: createTable<TData>({
      ...options,
      state: {} as TableState<TData>,
      onStateChange: () => {},
    }),
  }));

  const [nuqsState, setNuqsState] = useQueryStates(
    tableRef.current.parsers,
    { history: "push" },
  );

  tableRef.current.setOptions(prev => ({
    ...prev,
    columns: options.columns,
    data: options.data,
    state: nuqsState as TableState<TData>,
    onStateChange: setNuqsState,
  }));

  return tableRef.current;
};

export default useTableWithNuqs;
