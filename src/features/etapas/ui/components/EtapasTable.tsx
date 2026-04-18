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

import EtapaTableAdapter from "../adapters/EtapaTableAdapter";
import { useEtapaService } from "../hooks";

type EtapaRow = ReturnType<typeof EtapaTableAdapter>["table"][number];
type ColumnDeps = { deleting: boolean; deleteFn: (...args: any) => void };

const columnHelper = createColumnHelper<EtapaRow>();

const createColumns = ({ deleting, deleteFn }: ColumnDeps) => [
  columnHelper.accessor("descricao", {
    header: "Descrição",
    meta: { sortComponent: DefaultSortComponent, filterComponent: DefaultFilterComponent },
  }),
  columnHelper.accessor("metodologia", {
    header: "Metodologia",
    meta: { sortComponent: DefaultSortComponent, filterComponent: DefaultFilterComponent },
  }),
  columnHelper.accessor("ordem", {
    header: "Ordem",
    meta: { sortComponent: DefaultSortComponent },
  }),
  columnHelper.accessor("duracao", {
    header: "Duração",
    meta: { sortComponent: DefaultSortComponent },
  }),
  columnHelper.display({
    id: "acoes",
    header: "Ações",
    cell: (ctx) => (
      <Group gap={0} wrap="nowrap" justify="center">
        <EditButton to={`/etapas/${ctx.row.id}/editar`} />
        <DeleteButton target={Number(ctx.row.id)} deleting={deleting} onConfirm={deleteFn} entityName="a etapa" />
      </Group>
    ),
  }),
];

const EtapasTable = () => {
  const [tableState, setTableState] = useState<Record<string, any>>({});

  const memoizedFilters = useMemo(
    () => ({ descricao: tableState.descricao, metodologia: tableState.metodologia }),
    [tableState.descricao, tableState.metodologia],
  );
  const memoizedPageSize = useMemo(() => ({ pageSize: tableState.pageSize }), [tableState.pageSize]);

  const [debouncedFilters] = useDebouncedValue(memoizedFilters, 900);
  const [debouncedPageSize] = useDebouncedValue(memoizedPageSize, 900);

  const apiFieldMap: Record<string, string> = {
    metodologia: "metodologia.descricao",
  };

  const apiParams = Object.fromEntries(
    Object.entries({
      "filter[descricao]": debouncedFilters.descricao,
      "filter[metodologia.descricao]": debouncedFilters.metodologia,
      per_page: debouncedPageSize.pageSize,
      sort: parseAsSort.serialize(
        tableState.sort
          ? { ...tableState.sort, sortBy: apiFieldMap[tableState.sort.sortBy] ?? tableState.sort.sortBy }
          : null,
      ),
      page: tableState.pageIndex,
    }).filter(([, v]) => v != null && v !== ""),
  );

  const { etapas, deleteEtapaMutation } = useEtapaService({
    etapas: { enabled: true, params: apiParams },
  });

  const columns = useMemo(
    () => createColumns({ deleting: deleteEtapaMutation.isPending, deleteFn: deleteEtapaMutation.mutate }),
    [deleteEtapaMutation.isPending, deleteEtapaMutation.mutate],
  );

  const { table: data, pagination } = EtapaTableAdapter({
    etapas: etapas.data?.items ?? [],
    pagination: etapas.data?.pagination,
  });

  const table = useTableWithNuqs({ columns, data, getRowId: (row) => String(row.id) });

  const { pageIndex, pageSize, descricao, metodologia, sort } = table.getState();

  useEffect(() => {
    setTableState({ pageIndex, pageSize, descricao, metodologia, sort });
  }, [pageIndex, pageSize, descricao, metodologia, sort]);

  if (etapas.isPending) return <TableSkeleton />;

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

export default EtapasTable;
