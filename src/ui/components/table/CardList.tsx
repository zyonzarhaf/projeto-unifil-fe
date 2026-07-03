import {
  ActionIcon,
  Box,
  Button,
  Center,
  Drawer,
  Group,
  Paper,
  SegmentedControl,
  Select,
  Stack,
  Text,
  Tooltip,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconAdjustmentsHorizontal } from "@tabler/icons-react";
import { flexRender } from "@tanstack/react-table";

import { EmptyIcon } from "@/ui/components";
import type { ServerTableInstance } from "@/ui/hooks/useServerTable";

import DrawerInput from "./DrawerInput";
import TablePagination from "./TablePagination";

const borderStyle = {
  padding: "6px 0",
  borderBottom:
    "1px solid var(--mantine-color-default-border)",
};

const lastRowStyle = { padding: "6px 0" };

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "auto 1fr",
  gap: "0 12px",
};

type CardListProps<TData> = {
  serverTable: ServerTableInstance<TData>;
};

const CardList = <TData,>({ serverTable }: CardListProps<TData>) => {
  const {
    table,
    apply,
    canFilter,
    columnFilters,
    sorting,
    pagination,
    paginationData,
  } = serverTable;
  const [opened, { open, close }] = useDisclosure(false);

  const rows = table.getRowModel().rows;
  const columns = table.getVisibleLeafColumns();
  const actionsCol = columns.find((column) => column.id === "acoes");

  const filterableColumns = columns.filter((column) => canFilter(column));
  const sortableColumns = columns.filter((column) => column.columnDef.meta?.sortable);

  const hasActiveFilters = columnFilters.some(
    (filter) => filter.value !== "" && filter.value != null
  );
  const hasActiveSort = sorting.length > 0;
  const currentSort = sorting[0];

  const handleSortChange = (value: string | null) => {
    if (!value) {
      table.resetSorting();
      return;
    }
    table.setSorting([{ id: value, desc: currentSort?.desc ?? false }]);
  };

  return (
    <Stack gap="sm">
      {(filterableColumns.length > 0 || sortableColumns.length > 0) && (
        <Group justify="end">
          <Tooltip label="Filtros e ordenação">
            <ActionIcon
              variant="light"
              size="lg"
              onClick={open}
              aria-label="Filtros e ordenação"
            >
              <IconAdjustmentsHorizontal size={20} />
            </ActionIcon>
          </Tooltip>
        </Group>
      )}

      <Drawer
        opened={opened}
        onClose={close}
        position="bottom"
        size="75%"
        title="Filtros e Ordenação"
        lockScroll={false}
      >
        <Stack gap="md">
          {sortableColumns.length > 0 && (
            <>
              <Text fw={600} size="sm">Ordenação</Text>
              <Select
                placeholder="Ordenar por..."
                clearable
                data={sortableColumns.map((column) => ({
                  value: column.id,
                  label: (column.columnDef.header as string) ?? column.id,
                }))}
                value={currentSort?.id ?? null}
                onChange={handleSortChange}
              />
              {currentSort && (
                <SegmentedControl
                  fullWidth
                  value={currentSort.desc ? "desc" : "asc"}
                  onChange={(value) =>
                    table.setSorting([{ id: currentSort.id, desc: value === "desc" }])
                  }
                  data={[
                    { label: "Crescente", value: "asc" },
                    { label: "Decrescente", value: "desc" },
                  ]}
                />
              )}
            </>
          )}

          {filterableColumns.length > 0 && (
            <>
              <Text fw={600} size="sm">Filtros</Text>
              <Stack gap="xs">
                {filterableColumns.map((column) => (
                  <DrawerInput key={column.id} column={column} />
                ))}
              </Stack>
            </>
          )}

          <Group grow>
            <Button
              variant="light"
              color="gray"
              disabled={!hasActiveFilters && !hasActiveSort}
              onClick={() => {
                table.resetColumnFilters();
                table.resetSorting();
              }}
            >
              Limpar tudo
            </Button>
            <Button onClick={() => { apply(); close(); }}>
              Aplicar
            </Button>
          </Group>
        </Stack>
      </Drawer>

      {!rows.length ? (
        <Center h={200}>
          <EmptyIcon />
        </Center>
      ) : (
        rows.map((row) => {
          const actionsCell = actionsCol
            ? row.getVisibleCells().find((cell) => cell.column.id === "acoes")
            : null;

          const dataCells = row
            .getVisibleCells()
            .filter((cell) => cell.column.id !== "acoes");

          return (
            <Paper key={row.id} withBorder p="sm" radius="sm">
              <Group justify="space-between" mb="xs">
                <Text fw={700} size="sm">
                  {dataCells[0] &&
                    flexRender(
                      dataCells[0].column.columnDef.cell,
                      dataCells[0].getContext()
                    )}
                </Text>
                {actionsCell && (
                  <Group gap={0}>
                    {flexRender(
                      actionsCell.column.columnDef.cell,
                      actionsCell.getContext()
                    )}
                  </Group>
                )}
              </Group>

              <Box style={gridStyle}>
                {dataCells.slice(1).map((cell, idx) => {
                  const isLast = idx === dataCells.length - 2;
                  const style = isLast ? lastRowStyle : borderStyle;

                  return (
                    <Box key={cell.id} style={{ display: "contents" }}>
                      <Text size="sm" c="dimmed" style={style}>
                        {cell.column.columnDef.header as string}
                      </Text>
                      <Box style={style}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Paper>
          );
        })
      )}

      <TablePagination
        total={paginationData?.lastPage ?? 1}
        value={pagination.pageIndex + 1}
        onChange={(value) => table.setPageIndex(value - 1)}
      />
    </Stack>
  );
};

export default CardList;
