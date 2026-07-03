import { Group } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { createColumnHelper } from "@tanstack/react-table";
import { useMemo } from "react";

import { DeleteButton, EditButton, TableSkeleton, ViewButton } from "@/ui/components";
import { CardList, Table } from "@/ui/components/table";
import { useService } from "@/ui/context";
import jsonApiSerializer from "@/ui/hooks/jsonApiSerializer";
import useServerTable from "@/ui/hooks/useServerTable";

import TarefaTableAdapter from "../adapters/TarefaTableAdapter";
import { useTarefaService } from "../hooks";

type TarefaRow = ReturnType<typeof TarefaTableAdapter>["table"][number];
const columnHelper = createColumnHelper<TarefaRow>();

const createColumns = (deleting: boolean, deleteFn: (...args: any) => void) => [
  columnHelper.accessor("titulo", {
    header: "Título",
    meta: { input: { type: "text" }, sortable: true },
  }),
  columnHelper.accessor("projeto", {
    header: "Projeto",
    meta: { input: { type: "text" }, sortable: true },
  }),
  columnHelper.accessor("status", {
    header: "Status",
    meta: { input: { type: "text" }, sortable: true },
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
        <ViewButton to={`/tarefas/${ctx.row.id}`} />
        <EditButton to={`/tarefas/${ctx.row.id}/editar`} />
        <DeleteButton
          target={Number(ctx.row.id)}
          deleting={deleting}
          onConfirm={deleteFn}
          entityName="a tarefa"
        />
      </Group>
    ),
  }),
];

const TarefasTable = () => {
  const isMobile = useMediaQuery("(max-width: 48em)");
  const tarefaService = useService("tarefaService");
  const { deleteTarefaMutation } = useTarefaService({});

  const columns = useMemo(
    () => createColumns(deleteTarefaMutation.isPending, deleteTarefaMutation.mutate),
    [deleteTarefaMutation.isPending, deleteTarefaMutation.mutate]
  );

  const serverTable = useServerTable({
    columns,
    fetchMode: isMobile ? "manual" : "auto",
    getRowId: (row) => String(row.id),
    fetchFn: (params, signal) => tarefaService.findTarefas(params, { signal }),
    adapter: (items, pag) => TarefaTableAdapter({ tarefas: items, pagination: pag }),
    serializer: jsonApiSerializer,
    fieldMap: {
      titulo: "filter[titulo]",
      projeto: "filter[projeto.titulo]",
      status: "filter[status.descricao]",
    },
  });

  if (serverTable.isPending) return <TableSkeleton />;
  if (isMobile) return <CardList serverTable={serverTable} />;
  return <Table serverTable={serverTable} />;
};

export default TarefasTable;
