import { Group } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { createColumnHelper } from "@tanstack/react-table";
import { useMemo } from "react";

import { DeleteButton, EditButton, TableSkeleton, ViewButton } from "@/ui/components";
import { CardList, Table } from "@/ui/components/table";
import { useDIContainer } from "@/ui/context";
import jsonApiSerializer from "@/ui/hooks/jsonApiSerializer";
import useServerTable from "@/ui/hooks/useServerTable";

import ProjetoTableAdapter from "../adapters/ProjetoTableAdapter";
import { useProjeto } from "../hooks";

type ProjetoRow = ReturnType<typeof ProjetoTableAdapter>["table"][number];
const columnHelper = createColumnHelper<ProjetoRow>();

const createColumns = (deleting: boolean, deleteFn: (...args: any) => void) => [
  columnHelper.accessor("titulo", {
    header: "Título",
    meta: { input: { type: "text" }, sortable: true },
  }),
  columnHelper.accessor("status", {
    header: "Status",
    meta: { input: { type: "text" }, sortable: true },
  }),
  columnHelper.accessor("metodologia", {
    header: "Metodologia",
    meta: { input: { type: "text" }, sortable: true },
  }),
  columnHelper.accessor("tarefasCount", {
    header: "Tarefas",
  }),
  columnHelper.accessor("dataVencimento", {
    header: "Vencimento",
    meta: { sortable: true },
  }),
  columnHelper.display({
    id: "acoes",
    header: "Ações",
    cell: (ctx) => (
      <Group gap={0} wrap="nowrap" justify="center">
        <ViewButton to={`/projetos/${ctx.row.id}`} />
        <EditButton to={`/projetos/${ctx.row.id}/editar`} />
        <DeleteButton
          target={Number(ctx.row.id)}
          deleting={deleting}
          onConfirm={deleteFn}
          entityName="o projeto"
        />
      </Group>
    ),
  }),
];

const ProjetosTable = () => {
  const isMobile = useMediaQuery("(max-width: 48em)");
  const projetoRepository = useDIContainer("projetoRepository");
  const { deleteProjetoMutation } = useProjeto({});

  const columns = useMemo(
    () => createColumns(deleteProjetoMutation.isPending, deleteProjetoMutation.mutate),
    [deleteProjetoMutation.isPending, deleteProjetoMutation.mutate]
  );

  const serverTable = useServerTable({
    columns,
    fetchMode: isMobile ? "manual" : "auto",
    getRowId: (row) => String(row.id),
    fetchFn: (params, signal) => projetoRepository.findProjetos(params, { signal }),
    adapter: (items, pag) => ProjetoTableAdapter({ projetos: items, pagination: pag }),
    serializer: jsonApiSerializer,
    fieldMap: {
      titulo: "filter[titulo]",
      status: "filter[status.descricao]",
      metodologia: "filter[metodologia.descricao]",
    },
  });

  if (serverTable.isPending) return <TableSkeleton />;
  if (isMobile) return <CardList serverTable={serverTable} />;
  return <Table serverTable={serverTable} />;
};

export default ProjetosTable;
