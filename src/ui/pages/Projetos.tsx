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
  ProjetoCampoOrdenavel,
  ProjetoConsulta,
  ProjetoFiltros,
  ProjetoOutputDto,
} from "@/core/application-services/types";
import { DebouncedTextInput } from "@/ui/components/DebouncedTextInput";
import { DeleteButton } from "@/ui/components/DeleteButton";
import { EditButton } from "@/ui/components/EditButton";
import { TableSkeleton } from "@/ui/components/TableSkeleton";
import { ViewButton } from "@/ui/components/ViewButton";
import { useProjeto } from "@/ui/hooks/useProjeto";
import { toLocalDateString } from "@/ui/utils/formatters";

const itensPorPaginaPadrao = 15;
const semProjetos: ProjetoOutputDto[] = [];

const columnHelper = createColumnHelper<ProjetoOutputDto>();

const criarColunas = (excluindo: boolean, excluir: (id: number) => void) => [
  columnHelper.accessor("titulo", {
    header: "Título",
    meta: { filtro: "texto" },
  }),
  columnHelper.accessor("statusDescricao", {
    id: "status",
    header: "Status",
    meta: { filtro: "texto" },
  }),
  columnHelper.accessor("metodologiaDescricao", {
    id: "metodologia",
    header: "Metodologia",
    meta: { filtro: "texto" },
  }),
  columnHelper.accessor("tarefasCount", {
    header: "Tarefas",
    enableSorting: false,
  }),
  columnHelper.accessor("dataVencimento", {
    header: "Vencimento",
    enableSorting: false, // a API não ordena por data_vencimento
    cell: (ctx) => toLocalDateString(ctx.getValue() ?? "") ?? "—",
  }),
  columnHelper.display({
    id: "acoes",
    header: "Ações",
    cell: ({ row }) => (
      <Group gap={0} wrap="nowrap" justify="center">
        <ViewButton to={`/projetos/${row.id}`} />
        <EditButton to={`/projetos/${row.id}/editar`} />
        <DeleteButton
          target={row.original.id}
          deleting={excluindo}
          onConfirm={excluir}
          entityName="o projeto"
        />
      </Group>
    ),
  }),
];

export const Projetos = () => {
  const [paginacao, setPaginacao] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: itensPorPaginaPadrao,
  });
  const [ordenacao, setOrdenacao] = useState<SortingState>([]);
  const [filtros, setFiltros] = useState<ProjetoFiltros>({});

  const [colunaOrdenada] = ordenacao;
  const consulta: ProjetoConsulta = {
    pagina: paginacao.pageIndex + 1,
    itensPorPagina: paginacao.pageSize,
    ordenacao: colunaOrdenada && {
      campo: colunaOrdenada.id as ProjetoCampoOrdenavel,
      decrescente: colunaOrdenada.desc,
    },
    filtros,
  };

  const { projetos, deleteProjetoMutation } = useProjeto({
    projetos: { enabled: true, consulta },
  });

  const colunas = useMemo(
    () =>
      criarColunas(
        deleteProjetoMutation.isPending,
        deleteProjetoMutation.mutate
      ),
    [deleteProjetoMutation.isPending, deleteProjetoMutation.mutate]
  );

  // Com manualPagination, o TanStack não volta para a página 1 sozinho
  // (autoResetPageIndex desligado)
  const voltarParaPrimeiraPagina = () =>
    setPaginacao((atual) => ({ ...atual, pageIndex: 0 }));

  const aoMudarOrdenacao: OnChangeFn<SortingState> = (updater) => {
    setOrdenacao(updater);
    voltarParaPrimeiraPagina();
  };

  const aoMudarFiltro = (campo: keyof ProjetoFiltros, valor: string) => {
    setFiltros((atual) => ({ ...atual, [campo]: valor || undefined }));
    voltarParaPrimeiraPagina();
  };

  const tabela = useReactTable({
    data: projetos.data?.items ?? semProjetos,
    columns: colunas,
    getCoreRowModel: getCoreRowModel(),
    getRowId: (projeto) => String(projeto.id),
    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
    enableMultiSort: false, // a API aceita um campo só em `sort`
    rowCount: projetos.data?.pagination?.total ?? 0,
    state: { pagination: paginacao, sorting: ordenacao },
    onPaginationChange: setPaginacao,
    onSortingChange: aoMudarOrdenacao,
  });

  return (
    <Container fluid>
      <Group justify="space-between" align="end" wrap="wrap" mb="lg">
        <Box>
          <Title order={3}>Listar Projetos</Title>
          <Text c="dimmed">Visão geral de todos os projetos</Text>
        </Box>
        <Button leftSection={<IconPlus />} component={NavLink} to="novo">
          Cadastrar
        </Button>
      </Group>

      {projetos.isPending ? (
        <TableSkeleton />
      ) : (
        <>
          <ScrollArea>
            <Table
              highlightOnHover
              style={{ opacity: projetos.isPlaceholderData ? 0.6 : 1 }}
            >
              <Table.Thead>
                {tabela.getHeaderGroups().map((headerGroup) => (
                  <Table.Tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      const { column } = header;
                      const campo = column.id as keyof ProjetoFiltros;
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
                        Nenhum projeto encontrado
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
                {tabela.getRowCount()} projeto(s)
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
