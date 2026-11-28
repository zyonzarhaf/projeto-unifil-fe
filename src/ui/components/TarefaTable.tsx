import {
  Group,
  Pagination,
  ScrollArea,
  Select,
  Table,
  Text,
  UnstyledButton,
} from "@mantine/core";
import {
  IconArrowDown,
  IconArrowUp,
  IconArrowsSort,
  IconMessage,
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

import type {
  TarefaFiltrosInputDto,
  TarefaOutputDto,
} from "@/core/application-services/types";
import { tabela as tabelaAdapter } from "@/ui/adapters/tabela";
import { DebouncedTextInput } from "@/ui/components/DebouncedTextInput";
import { DeleteButton } from "@/ui/components/DeleteButton";
import { EditButton } from "@/ui/components/EditButton";
import { TableSkeleton } from "@/ui/components/TableSkeleton";
import { ViewButton } from "@/ui/components/ViewButton";
import { useTarefa } from "@/ui/hooks/useTarefa";
import {
  TarefaTablePresenter,
  type TarefaTableViewModel,
} from "@/ui/presenters/TarefaTablePresenter";

const itensPorPaginaPadrao = 15;
const semTarefas: TarefaOutputDto[] = [];

const columnHelper =
  createColumnHelper<TarefaTableViewModel["linhas"][number]>();

const criarColunaDeAcoes = (
  excluindo: boolean,
  excluir: (id: number) => void
) =>
  columnHelper.display({
    id: "acoes",
    header: "Ações",
    cell: ({ row }) => (
      <Group gap={0} wrap="nowrap" justify="center">
        <ViewButton
          to={`/tarefas/${row.id}`}
          icon={IconMessage}
          label="Comentários"
        />
        <EditButton to={`/tarefas/${row.id}/editar`} />
        <DeleteButton
          target={row.original.id}
          targetName={row.original.titulo}
          deleting={excluindo}
          onConfirm={excluir}
          entityName="a tarefa"
        />
      </Group>
    ),
  });

type Props = {
  // Restringe às tarefas do responsável; ausente, lista todas
  usuarioId?: number | undefined;
};

// Tarefas do projeto da sessão, que a API aplica sozinha
export const TarefaTable = ({ usuarioId }: Props) => {
  const [paginacao, setPaginacao] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: itensPorPaginaPadrao,
  });
  const [ordenacao, setOrdenacao] = useState<SortingState>([]);
  const [filtros, setFiltros] = useState<TarefaFiltrosInputDto>({});
  const [usuarioIdAnterior, setUsuarioIdAnterior] = useState(usuarioId);

  // Trocar o responsável muda o total de páginas: volta para a primeira
  if (usuarioId !== usuarioIdAnterior) {
    setUsuarioIdAnterior(usuarioId);
    setPaginacao((atual) => ({ ...atual, pageIndex: 0 }));
  }

  const consulta = tabelaAdapter.toConsultaInputDto({
    paginacao,
    ordenacao,
    filtros: { ...filtros, usuarioId },
  });

  const { tarefas, deleteTarefaMutation } = useTarefa({
    tarefas: { enabled: true, consulta },
  });

  const viewModel = useMemo(
    () => TarefaTablePresenter({ tarefas: tarefas.data?.items ?? semTarefas }),
    [tarefas.data]
  );

  const colunas = useMemo(
    () => [
      ...tabelaAdapter.toColumnDefs(viewModel),
      criarColunaDeAcoes(
        deleteTarefaMutation.isPending,
        deleteTarefaMutation.mutate
      ),
    ],
    [viewModel, deleteTarefaMutation.isPending, deleteTarefaMutation.mutate]
  );

  // Com manualPagination, o TanStack não volta para a página 1 sozinho
  // (autoResetPageIndex desligado)
  const voltarParaPrimeiraPagina = () =>
    setPaginacao((atual) => ({ ...atual, pageIndex: 0 }));

  const aoMudarOrdenacao: OnChangeFn<SortingState> = (updater) => {
    setOrdenacao(updater);
    voltarParaPrimeiraPagina();
  };

  const aoMudarFiltro = (campo: keyof TarefaFiltrosInputDto, valor: string) => {
    setFiltros((atual) => ({ ...atual, [campo]: valor }));
    voltarParaPrimeiraPagina();
  };

  const tabela = useReactTable({
    data: viewModel.linhas,
    columns: colunas,
    getCoreRowModel: getCoreRowModel(),
    getRowId: (linha) => String(linha.id),
    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
    enableMultiSort: false, // a API aceita um campo só em `sort`
    rowCount: tarefas.data?.pagination?.total ?? 0,
    state: { pagination: paginacao, sorting: ordenacao },
    onPaginationChange: setPaginacao,
    onSortingChange: aoMudarOrdenacao,
  });

  return (
    <>
      {tarefas.isPending ? (
        <TableSkeleton />
      ) : (
        <>
          <ScrollArea>
            <Table
              highlightOnHover
              className="tabela-com-acoes"
              style={{ opacity: tarefas.isPlaceholderData ? 0.6 : 1 }}
            >
              <Table.Thead>
                {tabela.getHeaderGroups().map((headerGroup) => (
                  <Table.Tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      const { column } = header;
                      const campo = column.id as keyof TarefaFiltrosInputDto;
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
                        Nenhuma tarefa encontrada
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
                {tabela.getRowCount()} tarefa(s)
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
    </>
  );
};
