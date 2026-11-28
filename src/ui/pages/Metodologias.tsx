import {
  Badge,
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
  getPaginationRowModel,
  useReactTable,
  type OnChangeFn,
  type PaginationState,
  type SortingState,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import { NavLink } from "react-router";

import type {
  MetodologiaFiltrosInputDto,
  MetodologiaOutputDto,
} from "@/core/application-services/types";
import { tabela as tabelaAdapter } from "@/ui/adapters/tabela";
import { BreadCrumbs } from "@/ui/components/BreadCrumbs";
import { DebouncedTextInput } from "@/ui/components/DebouncedTextInput";
import { DeleteButton } from "@/ui/components/DeleteButton";
import { EditButton } from "@/ui/components/EditButton";
import { TableSkeleton } from "@/ui/components/TableSkeleton";
import { ViewButton } from "@/ui/components/ViewButton";
import { useMetodologia } from "@/ui/hooks/useMetodologia";
import { useTrilhaDaSessao } from "@/ui/hooks/useTrilhaDaSessao";
import {
  MetodologiaTablePresenter,
  type MetodologiaTableViewModel,
} from "@/ui/presenters/MetodologiaTablePresenter";

const itensPorPaginaPadrao = 15;
const semMetodologias: MetodologiaOutputDto[] = [];

const columnHelper =
  createColumnHelper<MetodologiaTableViewModel["linhas"][number]>();

const criarColunaDeAcoes = (
  excluindo: boolean,
  excluir: (id: number) => void
) =>
  columnHelper.display({
    id: "acoes",
    header: "Ações",
    cell: ({ row }) => (
      <Group gap={0} wrap="nowrap" justify="center">
        <ViewButton to={`/metodologias/${row.id}`} />
        <EditButton to={`/metodologias/${row.id}/editar`} />
        <DeleteButton
          target={row.original.id}
          targetName={row.original.descricao}
          deleting={excluindo}
          onConfirm={excluir}
          entityName="a metodologia"
        />
      </Group>
    ),
  });

const Etiquetas = ({
  etiquetas,
  excedentes,
}: MetodologiaTableViewModel["linhas"][number]["etapas"]) =>
  etiquetas.length === 0 ? (
    "—"
  ) : (
    <Group gap={4} wrap="nowrap">
      {etiquetas.map((etiqueta, i) => (
        <Badge key={i} size="sm" maw={160}>
          {etiqueta}
        </Badge>
      ))}
      {excedentes > 0 && (
        <Text span fw={700} title={`Mais ${excedentes} etapa(s)`}>
          …
        </Text>
      )}
    </Group>
  );

export const Metodologias = () => {
  const trilha = useTrilhaDaSessao("organizacao");
  const links = [...trilha, { url: "/metodologias", label: "Metodologias" }];

  const [paginacao, setPaginacao] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: itensPorPaginaPadrao,
  });
  const [ordenacao, setOrdenacao] = useState<SortingState>([]);
  const [filtros, setFiltros] = useState<MetodologiaFiltrosInputDto>({});

  const consulta = tabelaAdapter.toConsultaInputDto({
    ordenacao,
    filtros,
  });

  const { metodologias, deleteMetodologiaMutation } = useMetodologia({
    metodologias: { enabled: true, consulta },
  });

  const viewModel = useMemo(
    () =>
      MetodologiaTablePresenter({
        metodologias: metodologias.data?.items ?? semMetodologias,
      }),
    [metodologias.data]
  );

  const colunas = useMemo(
    () => [
      ...tabelaAdapter.toColumnDefs(viewModel),
      criarColunaDeAcoes(
        deleteMetodologiaMutation.isPending,
        deleteMetodologiaMutation.mutate
      ),
    ],
    [
      viewModel,
      deleteMetodologiaMutation.isPending,
      deleteMetodologiaMutation.mutate,
    ]
  );

  const voltarParaPrimeiraPagina = () =>
    setPaginacao((atual) => ({ ...atual, pageIndex: 0 }));

  const aoMudarOrdenacao: OnChangeFn<SortingState> = (updater) => {
    setOrdenacao(updater);
    voltarParaPrimeiraPagina();
  };

  const aoMudarFiltro = (
    campo: keyof MetodologiaFiltrosInputDto,
    valor: string
  ) => {
    setFiltros((atual) => ({ ...atual, [campo]: valor }));
    voltarParaPrimeiraPagina();
  };

  const tabela = useReactTable({
    data: viewModel.linhas,
    columns: colunas,
    getCoreRowModel: getCoreRowModel(),
    // A API devolve todos os registros de uma vez: ordenação e filtro no
    // servidor, paginação no cliente
    getPaginationRowModel: getPaginationRowModel(),
    getRowId: (linha) => String(linha.id),
    manualSorting: true,
    manualFiltering: true,
    enableMultiSort: false, // a API aceita um campo só em `sort`
    state: { pagination: paginacao, sorting: ordenacao },
    onPaginationChange: setPaginacao,
    onSortingChange: aoMudarOrdenacao,
  });

  return (
    <Container fluid>
      <Group justify="space-between" align="end" wrap="wrap" mb="lg">
        <Box>
          <BreadCrumbs links={links} />
          <Title order={3}>Listar Metodologias</Title>
          <Text c="dimmed">Visão geral de todas as metodologias</Text>
        </Box>
        <Button leftSection={<IconPlus />} component={NavLink} to="nova">
          Cadastrar
        </Button>
      </Group>

      {metodologias.isPending ? (
        <TableSkeleton />
      ) : (
        <>
          <ScrollArea>
            <Table
              highlightOnHover
              className="tabela-com-acoes"
              style={{ opacity: metodologias.isPlaceholderData ? 0.6 : 1 }}
            >
              <Table.Thead>
                {tabela.getHeaderGroups().map((headerGroup) => (
                  <Table.Tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      const { column } = header;
                      const campo =
                        column.id as keyof MetodologiaFiltrosInputDto;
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
                        Nenhuma metodologia encontrada
                      </Text>
                    </Table.Td>
                  </Table.Tr>
                ) : (
                  tabela.getRowModel().rows.map((row) => (
                    <Table.Tr key={row.id}>
                      {row.getVisibleCells().map((cell) => (
                        <Table.Td key={cell.id}>
                          {cell.column.columnDef.meta?.exibicao ===
                          "etiquetas" ? (
                            <Etiquetas {...row.original.etapas} />
                          ) : (
                            flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )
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
                {tabela.getRowCount()} metodologia(s)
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
