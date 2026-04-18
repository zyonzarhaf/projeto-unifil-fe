import { Box, Group, Paper, ScrollArea, Table } from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import classNames from "classnames";
import { useEffect, useMemo, useState } from "react";

import { createColumnHelper } from "@/lib/tableWithNuqs/core/columnHelper";
import useTableWithNuqs from "@/lib/tableWithNuqs/useTableWithNuqs";
import { renderCell } from "@/lib/tableWithNuqs/utils";
import { DeleteButton, EditButton, EmptyIcon, TableSkeleton } from "@/ui/components";
import {
  ClearFiltersControl,
  ColumnVisibilityControl,
  DefaultFilterComponent,
  DefaultSortComponent,
  DensityToggleControl,
  FilterToggleControl,
  PageSizeControl,
  TablePagination,
} from "@/ui/components/table";
import classes from "@/ui/styles/Table.module.css";
import { parseAsSort } from "@/ui/utils/parsers";

import StatusTableAdapter from "../adapters/StatusTableAdapter";
import { useStatusService } from "../hooks";

type StatusRow = ReturnType<typeof StatusTableAdapter>["table"][number];
type ColumnDeps = { deleting: boolean; deleteFn: (...args: any) => void };

const columnHelper = createColumnHelper<StatusRow>();

const createColumns = ({ deleting, deleteFn }: ColumnDeps) => [
  columnHelper.accessor("descricao", {
    header: "Descrição",
    meta: { sortComponent: DefaultSortComponent, filterComponent: DefaultFilterComponent },
  }),
  columnHelper.display({
    id: "acoes",
    header: "Ações",
    cell: (ctx) => (
      <Group gap={0} wrap="nowrap" justify="center">
        <EditButton to={`/status/${ctx.row.id}/editar`} />
        <DeleteButton target={Number(ctx.row.id)} deleting={deleting} onConfirm={deleteFn} entityName="o status" />
      </Group>
    ),
  }),
];

const StatusTable = () => {
  const [tableState, setTableState] = useState<Record<string, any>>({});

  const memoizedFilters = useMemo(() => ({ descricao: tableState.descricao }), [tableState.descricao]);
  const memoizedPageSize = useMemo(() => ({ pageSize: tableState.pageSize }), [tableState.pageSize]);

  const [debouncedFilters] = useDebouncedValue(memoizedFilters, 900);
  const [debouncedPageSize] = useDebouncedValue(memoizedPageSize, 900);

  const apiParams = Object.fromEntries(
    Object.entries({
      "filter[descricao]": debouncedFilters.descricao,
      per_page: debouncedPageSize.pageSize,
      sort: parseAsSort.serialize(tableState.sort ?? null),
      page: tableState.pageIndex,
    }).filter(([, v]) => v != null && v !== ""),
  );

  const { statusList, deleteStatusMutation } = useStatusService({
    statusList: { enabled: true, params: apiParams },
  });

  const columns = useMemo(
    () => createColumns({ deleting: deleteStatusMutation.isPending, deleteFn: deleteStatusMutation.mutate }),
    [deleteStatusMutation.isPending, deleteStatusMutation.mutate],
  );

  const { table: data, pagination } = StatusTableAdapter({
    statusList: statusList.data?.items ?? [],
    pagination: statusList.data?.pagination,
  });

  const table = useTableWithNuqs({ columns, data, getRowId: (row) => String(row.id) });

  const { pageIndex, pageSize, descricao, sort } = table.getState();

  useEffect(() => {
    setTableState({ pageIndex, pageSize, descricao, sort });
  }, [pageIndex, pageSize, descricao, sort]);

  if (statusList.isPending) return <TableSkeleton />;

  return (
    <>
      <Group justify="end" gap="xs" mb="lg">
        <PageSizeControl pageSize={table.getPageSize()} total={pagination?.total ?? 0} showing={data.length} onChange={(v) => table.setPageSize(v)} />
        <DensityToggleControl density={table.getDensity()} compact={["xs", "sm", "md"]} onToggle={() => table.cycleDensity()} />
        <ColumnVisibilityControl
          columns={table.getAllColumns().map((col) => ({ id: col.id, label: col.columnDef.header ?? col.id, visible: col.getIsVisible() }))}
          onToggle={(id) => table.getColumn(id)?.toggleVisibility()}
          onHideAll={() => table.toggleAllColumnVisibility(false)}
          onShowAll={() => table.toggleAllColumnVisibility(true)}
        />
        <FilterToggleControl visible={table.getIsSomeColumnFiltersVisible()} onToggle={() => table.toggleAllColumnFiltersVisibility()} />
        <ClearFiltersControl disabled={!table.getIsSomeColumnsFiltered()} onClear={() => table.resetColumnFilters()} />
      </Group>

      <Paper withBorder radius="sm" shadow="none">
        <ScrollArea>
          <Table highlightOnHover withColumnBorders verticalSpacing={table.getDensity()} horizontalSpacing={table.getDensity()}>
            <Table.Thead>
              <Table.Tr className={classes.textNoWrap ?? ""}>
                {table.getVisibleColumns().map((column) => (
                  <Table.Th key={column.id} className={classes.tableCell ?? ""}>
                    {column.getCanSort() ? (
                      <Group justify="space-between" wrap="nowrap">
                        <Box>{column.columnDef.header}</Box>
                        {column.columnDef.meta?.sortComponent?.({ sorted: column.getIsSorted(), onToggle: () => column.toggleSorting() })}
                      </Group>
                    ) : (
                      column.columnDef.header
                    )}
                  </Table.Th>
                ))}
              </Table.Tr>
              <Table.Tr className={classNames(classes.textNoWrap, { [classes.filterRowHidden ?? ""]: !table.getIsSomeColumnFiltersVisible() }) ?? ""}>
                {table.getVisibleColumns().map((column) => (
                  <Table.Th
                    key={column.id}
                    className={classNames(classes.filterCell, {
                      [classes.filterCellVisible ?? ""]: table.getIsSomeColumnFiltersVisible(),
                      [classes.filterCellHidden ?? ""]: !table.getIsSomeColumnFiltersVisible(),
                    }) ?? ""}
                  >
                    {column.getCanFilter() &&
                      column.columnDef.meta?.filterComponent?.({
                        value: String(column.getFilterValue() ?? ""),
                        onChange: (value: string) => column.setFilterValue(value),
                        visible: table.getIsSomeColumnFiltersVisible(),
                      })}
                  </Table.Th>
                ))}
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {!table.getRowModel().rows.length ? (
                <Table.Tr>
                  <Table.Td colSpan={table.getVisibleColumns().length}><EmptyIcon /></Table.Td>
                </Table.Tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <Table.Tr key={row.id} className={classes.textNoWrap ?? ""}>
                    {row.getVisibleCells().map((cell) => (
                      <Table.Td key={cell.id} className={classes.tableCell ?? ""}>{renderCell(cell)}</Table.Td>
                    ))}
                  </Table.Tr>
                ))
              )}
            </Table.Tbody>
          </Table>
        </ScrollArea>
      </Paper>

      <TablePagination total={pagination?.lastPage ?? 1} value={pageIndex} onChange={(v) => table.setPageIndex(v)} />
    </>
  );
};

export default StatusTable;
