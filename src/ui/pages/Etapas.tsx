import {
  Box,
  Button,
  Container,
  Group,
  Pagination,
  ScrollArea,
  Select,
  Table,
  Text,
  Title,
  UnstyledButton,
} from "@mantine/core";
import {
  IconArrowDown,
  IconArrowUp,
  IconArrowsSort,
  IconPlus,
} from "@tabler/icons-react";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
  type OnChangeFn,
  type PaginationState,
  type SortingState,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import { NavLink } from "react-router";

import type {
  EtapaCampoOrdenavel,
  EtapaConsulta,
  EtapaFiltros,
  EtapaOutputDto,
} from "@/core/application-services/types";
import { DebouncedTextInput } from "@/ui/components/DebouncedTextInput";
import { DeleteButton } from "@/ui/components/DeleteButton";
import { EditButton } from "@/ui/components/EditButton";
import { TableSkeleton } from "@/ui/components/TableSkeleton";
import { useEtapa } from "@/ui/hooks/useEtapa";

const itensPorPaginaPadrao = 15;
const semEtapas: EtapaOutputDto[] = [];

const columnHelper = createColumnHelper<EtapaOutputDto>();

const criarColunas = (excluindo: boolean, excluir: (id: number) => void) => [
  columnHelper.accessor("descricao", {
    header: "Descrição",
    meta: { filtro: "texto" },
  }),
  columnHelper.accessor("metodologiaDescricao", {
    id: "metodologia",
    header: "Metodologia",
    meta: { filtro: "texto" },
  }),
  columnHelper.accessor("ordem", {
    header: "Ordem",
    cell: (ctx) => ctx.getValue() ?? "—",
  }),
  columnHelper.accessor("duracao", {
    header: "Duração",
    cell: (ctx) => (ctx.getValue() != null ? `${ctx.getValue()}d` : "—"),
  }),
  columnHelper.display({
    id: "acoes",
    header: "Ações",
    cell: ({ row }) => (
      <Group gap={0} wrap="nowrap" justify="center">
        <EditButton to={`${row.id}/editar`} />
        <DeleteButton
          target={row.original.id}
          deleting={excluindo}
          onConfirm={excluir}
          entityName="a etapa"
        />
      </Group>
    ),
  }),
];

export const Etapas = () => {
  const [paginacao, setPaginacao] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: itensPorPaginaPadrao,
  });
  const [ordenacao, setOrdenacao] = useState<SortingState>([]);
  const [filtros, setFiltros] = useState<EtapaFiltros>({});

  const [colunaOrdenada] = ordenacao;
  const consulta: EtapaConsulta = {
    pagina: paginacao.pageIndex + 1,
    itensPorPagina: paginacao.pageSize,
    ordenacao: colunaOrdenada && {
      campo: colunaOrdenada.id as EtapaCampoOrdenavel,
      decrescente: colunaOrdenada.desc,
    },
    filtros,
  };

  const { etapas, deleteEtapaMutation } = useEtapa({
    etapas: { enabled: true, consulta },
  });

  const colunas = useMemo(
    () =>
      criarColunas(deleteEtapaMutation.isPending, deleteEtapaMutation.mutate),
    [deleteEtapaMutation.isPending, deleteEtapaMutation.mutate]
  );

  // Com manualPagination, o TanStack não volta para a página 1 sozinho
  // (autoResetPageIndex desligado)
  const voltarParaPrimeiraPagina = () =>
    setPaginacao((atual) => ({ ...atual, pageIndex: 0 }));

  const aoMudarOrdenacao: OnChangeFn<SortingState> = (updater) => {
    setOrdenacao(updater);
    voltarParaPrimeiraPagina();
  };

  const aoMudarFiltro = (campo: keyof EtapaFiltros, valor: string) => {
    setFiltros((atual) => ({ ...atual, [campo]: valor || undefined }));
    voltarParaPrimeiraPagina();
  };

  const tabela = useReactTable({
    data: etapas.data?.items ?? semEtapas,
    columns: colunas,
    getCoreRowModel: getCoreRowModel(),
    getRowId: (linha) => String(linha.id),
    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
    enableMultiSort: false, // a API aceita um campo só em `sort`
    rowCount: etapas.data?.pagination?.total ?? 0,
    state: { pagination: paginacao, sorting: ordenacao },
    onPaginationChange: setPaginacao,
    onSortingChange: aoMudarOrdenacao,
  });

  return (
    <Container fluid>
      <Group justify="space-between" align="end" wrap="wrap" mb="lg">
        <Box>
          <Title order={3}>Listar Etapas</Title>
          <Text c="dimmed">Visão geral de todas as etapas</Text>
        </Box>
        <Button leftSection={<IconPlus />} component={NavLink} to="nova">
          Cadastrar
        </Button>
      </Group>

      {etapas.isPending ? (
        <TableSkeleton />
      ) : (
        <>
          <ScrollArea>
            <Table
              highlightOnHover
              style={{ opacity: etapas.isPlaceholderData ? 0.6 : 1 }}
            >
              <Table.Thead>
                {tabela.getHeaderGroups().map((headerGroup) => (
                  <Table.Tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      const { column } = header;
                      const campo = column.id as keyof EtapaFiltros;
                      const titulo = flexRender(
                        column.columnDef.header,
                        header.getContext()
                      );

                      return (
                        <Table.Th key={header.id}>
                          {column.getCanSort() ? (
                            <UnstyledButton
                              onClick={column.getToggleSortingHandler()}
                            >
                              <Group gap={4} wrap="nowrap">
                                {titulo}
                                {{
                                  asc: <IconArrowUp size={14} />,
                                  desc: <IconArrowDown size={14} />,
                                }[column.getIsSorted() as string] ?? (
                                  <IconArrowsSort size={14} />
                                )}
                              </Group>
                            </UnstyledButton>
                          ) : (
                            titulo
                          )}
                          {column.columnDef.meta?.filtro === "texto" && (
                            <DebouncedTextInput
                              mt={4}
                              size="xs"
                              placeholder="Filtrar..."
                              value={String(filtros[campo] ?? "")}
                              onChange={(valor) => aoMudarFiltro(campo, valor)}
                            />
                          )}
                        </Table.Th>
                      );
                    })}
                  </Table.Tr>
                ))}
              </Table.Thead>
              <Table.Tbody>
                {tabela.getRowModel().rows.length === 0 ? (
                  <Table.Tr>
                    <Table.Td colSpan={tabela.getVisibleLeafColumns().length}>
                      <Text ta="center" c="dimmed">
                        Nenhuma etapa encontrada
                      </Text>
                    </Table.Td>
                  </Table.Tr>
                ) : (
                  tabela.getRowModel().rows.map((row) => (
                    <Table.Tr key={row.id}>
                      {row.getVisibleCells().map((cell) => (
                        <Table.Td key={cell.id}>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </Table.Td>
                      ))}
                    </Table.Tr>
                  ))
                )}
              </Table.Tbody>
            </Table>
          </ScrollArea>

          <Group justify="space-between" mt="md">
            <Group gap="xs">
              <Select
                w={90}
                data={["15", "30", "50"]}
                value={String(paginacao.pageSize)}
                onChange={(valor) => tabela.setPageSize(Number(valor))}
                allowDeselect={false}
              />
              <Text size="sm" c="dimmed">
                {tabela.getRowCount()} etapa(s)
              </Text>
            </Group>
            <Pagination
              total={tabela.getPageCount()}
              value={paginacao.pageIndex + 1}
              onChange={(pagina) => tabela.setPageIndex(pagina - 1)}
            />
          </Group>
        </>
      )}
    </Container>
  );
};
