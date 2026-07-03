import type { ColumnFiltersState, SortingState } from "@tanstack/react-table";

import type { PaginationState } from "./useServerTable";

const jsonApiSerializer = {
  serializeFilters: (
    filters: ColumnFiltersState,
    fieldMap: Record<string, string>
  ) =>
    filters.reduce<Record<string, unknown>>((params, column) => {
      const apiField = fieldMap[column.id];
      if (apiField && column.value) params[apiField] = column.value;
      return params;
    }, {}),

  serializeSort: (sorting: SortingState) => {
    if (!sorting.length) return {};
    const sort = sorting
      .map((col) => {
        const snakeField = col.id
          .replace(/([a-z])([A-Z])/g, "$1_$2")
          .toLowerCase();
        return col.desc ? `-${snakeField}` : snakeField;
      })
      .join(",");
    return { sort };
  },

  serializePagination: (pagination: PaginationState) => ({
    page: pagination.pageIndex + 1,
    per_page: pagination.pageSize,
  }),
};

export default jsonApiSerializer;
