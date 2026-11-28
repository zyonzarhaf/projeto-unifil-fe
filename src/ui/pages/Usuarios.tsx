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
  UsuarioFiltrosInputDto,
  UsuarioOutputDto,
} from "@/core/application-services/types";
import { tabela as tabelaAdapter } from "@/ui/adapters/tabela";
import { BreadCrumbs } from "@/ui/components/BreadCrumbs";
import { DebouncedTextInput } from "@/ui/components/DebouncedTextInput";
import { DeleteButton } from "@/ui/components/DeleteButton";
import { EditButton } from "@/ui/components/EditButton";
import { TableSkeleton } from "@/ui/components/TableSkeleton";
import { useAuth } from "@/ui/context/useAuth";
import { usePermissions } from "@/ui/hooks/usePermissions";
import { useTrilhaDaSessao } from "@/ui/hooks/useTrilhaDaSessao";
import { useUsuario } from "@/ui/hooks/useUsuario";
import {
  UsuarioTablePresenter,
  type UsuarioTableViewModel,
} from "@/ui/presenters/UsuarioTablePresenter";

const itensPorPaginaPadrao = 15;
const semUsuarios: UsuarioOutputDto[] = [];

const columnHelper =
  createColumnHelper<UsuarioTableViewModel["linhas"][number]>();

const criarColunaDeAcoes = (
  excluindo: boolean,
  excluir: (id: number) => void
) =>
  columnHelper.display({
    id: "acoes",
    header: "Ações",
    cell: ({ row }) => {
      switch (row.original.acoes) {
        case "perfil":
          return (
            <Group gap={0} wrap="nowrap" justify="center">
              <EditButton to="/perfil" />
            </Group>
          );
        case "gerenciar":
          return (
            <Group gap={0} wrap="nowrap" justify="center">
              <EditButton to={`${row.id}/editar`} />
              <DeleteButton
                target={row.original.id}
                targetName={`${row.original.nome} ${row.original.sobrenome}`}
                deleting={excluindo}
                onConfirm={excluir}
                entityName="o usuário"
              />
            </Group>
          );
        case "nenhuma":
          return null;
      }
    },
  });

export const Usuarios = () => {
  const trilha = useTrilhaDaSessao("organizacao");
  const links = [...trilha, { url: "/usuarios", label: "Usuários" }];

  const [paginacao, setPaginacao] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: itensPorPaginaPadrao,
  });
  const [ordenacao, setOrdenacao] = useState<SortingState>([]);
  const [filtros, setFiltros] = useState<UsuarioFiltrosInputDto>({});

  const consulta = tabelaAdapter.toConsultaInputDto({
    paginacao,
    ordenacao,
    filtros,
  });

  const { usuarios, deleteUsuarioMutation } = useUsuario({
    usuarios: { enabled: true, consulta },
  });

  const { user } = useAuth();
  const { can } = usePermissions();
  const gerenciaQualquerPapel = can("usuarios.atualizar-entre-organizacoes");

  const viewModel = useMemo(
    () =>
      UsuarioTablePresenter({
        usuarios: usuarios.data?.items ?? semUsuarios,
        usuarioAutenticadoId: user?.id,
        gerenciaQualquerPapel,
      }),
    [usuarios.data, user?.id, gerenciaQualquerPapel]
  );

  const colunas = useMemo(
    () => [
      ...tabelaAdapter.toColumnDefs(viewModel),
      criarColunaDeAcoes(
        deleteUsuarioMutation.isPending,
        deleteUsuarioMutation.mutate
      ),
    ],
    [viewModel, deleteUsuarioMutation.isPending, deleteUsuarioMutation.mutate]
  );

  // Com manualPagination, o TanStack não volta para a página 1 sozinho
  // (autoResetPageIndex desligado)
  const voltarParaPrimeiraPagina = () =>
    setPaginacao((atual) => ({ ...atual, pageIndex: 0 }));

  const aoMudarOrdenacao: OnChangeFn<SortingState> = (updater) => {
    setOrdenacao(updater);
    voltarParaPrimeiraPagina();
  };

  const aoMudarFiltro = (
    campo: keyof UsuarioFiltrosInputDto,
    valor: string
  ) => {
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
    rowCount: usuarios.data?.pagination?.total ?? 0,
    state: { pagination: paginacao, sorting: ordenacao },
    onPaginationChange: setPaginacao,
    onSortingChange: aoMudarOrdenacao,
  });

  return (
    <Container fluid>
      <Group justify="space-between" align="end" wrap="wrap" mb="lg">
        <Box>
          <BreadCrumbs links={links} />
          <Title order={3}>Listar Usuários</Title>
          <Text c="dimmed">Visão geral de todos os usuários</Text>
        </Box>
        <Button leftSection={<IconPlus />} component={NavLink} to="novo">
          Cadastrar
        </Button>
      </Group>

      {usuarios.isPending ? (
        <TableSkeleton />
      ) : (
        <>
          <ScrollArea>
            <Table
              highlightOnHover
              className="tabela-com-acoes"
              style={{ opacity: usuarios.isPlaceholderData ? 0.6 : 1 }}
            >
              <Table.Thead>
                {tabela.getHeaderGroups().map((headerGroup) => (
                  <Table.Tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      const { column } = header;
                      const campo = column.id as keyof UsuarioFiltrosInputDto;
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
                        Nenhum usuário encontrado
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
                {tabela.getRowCount()} usuário(s)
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
