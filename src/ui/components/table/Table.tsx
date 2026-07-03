import { Box, Group, Paper, ScrollArea, Table as MantineTable } from "@mantine/core";
import { flexRender } from "@tanstack/react-table";
import classNames from "classnames";

import { EmptyIcon } from "@/ui/components";
import type { ServerTableInstance } from "@/ui/hooks/useServerTable";
import classes from "@/ui/styles/Table.module.css";

import ClearFiltersControl from "./ClearFiltersControl";
import ColumnVisibilityControl from "./ColumnVisibilityControl";
import DensityToggleControl from "./DensityToggleControl";
import FilterToggleControl from "./FilterToggleControl";
import PageSizeControl from "./PageSizeControl";
import SortToggle from "./SortToggle";
import TableInput from "./TableInput";
import TablePagination from "./TablePagination";

type TableProps<TData> = {
  serverTable: ServerTableInstance<TData>;
};

const Table = <TData,>({ serverTable }: TableProps<TData>) => {
  const {
    table,
    canFilter,
    density,
    cycleDensity,
    filtersVisible,
    toggleFiltersVisibility,
    columnFilters,
    pagination,
    paginationData,
    data,
  } = serverTable;

  const hasActiveFilters = columnFilters.some((filter) => filter.value !== "" && filter.value != null);

  return (
    <>
      <Group justify="end" gap="xs" mb="lg">
        <PageSizeControl
          pageSize={pagination.pageSize}
          total={paginationData?.total ?? 0}
          showing={data.length}
          onChange={(value) => table.setPageSize(value)}
        />
        <DensityToggleControl
          density={density}
          compact={["xs", "sm", "md"]}
          onToggle={cycleDensity}
        />
        <ColumnVisibilityControl
          columns={table.getAllLeafColumns().map((column) => ({
            id: column.id,
            label: (column.columnDef.header as string) ?? column.id,
            visible: column.getIsVisible(),
          }))}
          onToggle={(id) => table.getColumn(id)?.toggleVisibility()}
          onHideAll={() =>
            table.setColumnVisibility(
              Object.fromEntries(table.getAllLeafColumns().map((column) => [column.id, false]))
            )
          }
          onShowAll={() => table.resetColumnVisibility()}
        />
        <FilterToggleControl
          visible={filtersVisible}
          onToggle={toggleFiltersVisibility}
        />
        <ClearFiltersControl
          disabled={!hasActiveFilters}
          onClear={() => table.resetColumnFilters()}
        />
      </Group>

      <Paper shadow="none" withBorder={false}>
        <ScrollArea>
          <MantineTable
            highlightOnHover
            verticalSpacing={density}
            horizontalSpacing={density}
          >
            <MantineTable.Thead>
              <MantineTable.Tr className={classes.textNoWrap ?? ""}>
                {table.getVisibleLeafColumns().map((column) => (
                  <MantineTable.Th key={column.id} className={classes.tableCell ?? ""}>
                    {column.columnDef.meta?.sortable ? (
                      <Group gap={4} wrap="nowrap" align="center">
                        <Box>{column.columnDef.header as string}</Box>
                        <SortToggle
                          sorted={column.getIsSorted()}
                          onToggle={() => column.toggleSorting()}
                        />
                      </Group>
                    ) : (
                      (column.columnDef.header as string)
                    )}
                  </MantineTable.Th>
                ))}
              </MantineTable.Tr>
              <MantineTable.Tr
                className={
                  classNames(classes.textNoWrap, {
                    [classes.filterRowHidden ?? ""]: !filtersVisible,
                  }) ?? ""
                }
              >
                {table.getVisibleLeafColumns().map((column) => (
                  <MantineTable.Th
                    key={column.id}
                    className={
                      classNames(classes.filterCell, {
                        [classes.filterCellVisible ?? ""]: filtersVisible,
                        [classes.filterCellHidden ?? ""]: !filtersVisible,
                      }) ?? ""
                    }
                  >
                    {canFilter(column) && (
                      <TableInput
                        column={column}
                        className={
                          filtersVisible
                            ? classes.filterInputVisible ?? ""
                            : classes.filterInputHidden ?? ""
                        }
                      />
                    )}
                  </MantineTable.Th>
                ))}
              </MantineTable.Tr>
            </MantineTable.Thead>
            <MantineTable.Tbody>
              {!table.getRowModel().rows.length ? (
                <MantineTable.Tr>
                  <MantineTable.Td colSpan={table.getVisibleLeafColumns().length}>
                    <EmptyIcon />
                  </MantineTable.Td>
                </MantineTable.Tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <MantineTable.Tr key={row.id} className={classes.textNoWrap ?? ""}>
                    {row.getVisibleCells().map((cell) => (
                      <MantineTable.Td
                        key={cell.id}
                        className={classes.tableCell ?? ""}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </MantineTable.Td>
                    ))}
                  </MantineTable.Tr>
                ))
              )}
            </MantineTable.Tbody>
          </MantineTable>
        </ScrollArea>
      </Paper>

      <TablePagination
        total={paginationData?.lastPage ?? 1}
        value={pagination.pageIndex + 1}
        onChange={(value) => table.setPageIndex(value - 1)}
      />
    </>
  );
};

export default Table;
