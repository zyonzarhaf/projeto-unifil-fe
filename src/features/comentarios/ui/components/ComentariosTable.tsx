import { Group } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { createColumnHelper } from "@tanstack/react-table";
import { useMemo } from "react";

import { DeleteButton, TableSkeleton } from "@/ui/components";
import { CardList, Table } from "@/ui/components/table";
import { useService } from "@/ui/context";
import jsonApiSerializer from "@/ui/hooks/jsonApiSerializer";
import useServerTable from "@/ui/hooks/useServerTable";

import ComentarioTableAdapter from "../adapters/ComentarioTableAdapter";
import { useComentarioService } from "../hooks";

type ComentarioRow = ReturnType<typeof ComentarioTableAdapter>["table"][number];
const columnHelper = createColumnHelper<ComentarioRow>();

const createColumns = (deleting: boolean, deleteFn: (...args: any) => void) => [
  columnHelper.accessor("conteudo", {
    header: "Conteúdo",
    meta: { input: { type: "text" }, sortable: true },
  }),
  columnHelper.accessor("usuario", {
    header: "Usuário",
  }),
  columnHelper.accessor("tarefa", {
    header: "Tarefa",
  }),
  columnHelper.accessor("criadoEm", {
    header: "Criado em",
    meta: { sortable: true },
  }),
  columnHelper.display({
    id: "acoes",
    header: "Ações",
    cell: (ctx) => (
      <Group gap={0} wrap="nowrap" justify="center">
        <DeleteButton
          target={Number(ctx.row.id)}
          deleting={deleting}
          onConfirm={deleteFn}
          entityName="o comentário"
        />
      </Group>
    ),
  }),
];

const ComentariosTable = () => {
  const isMobile = useMediaQuery("(max-width: 48em)");
  const comentarioService = useService("comentarioService");
  const { deleteComentarioMutation } = useComentarioService({});

  const columns = useMemo(
    () => createColumns(deleteComentarioMutation.isPending, deleteComentarioMutation.mutate),
    [deleteComentarioMutation.isPending, deleteComentarioMutation.mutate]
  );

  const serverTable = useServerTable({
    columns,
    fetchMode: isMobile ? "manual" : "auto",
    getRowId: (row) => String(row.id),
    fetchFn: (params, signal) => comentarioService.findComentarios(params, { signal }),
    adapter: (items, pag) => ComentarioTableAdapter({ comentarios: items, pagination: pag }),
    serializer: jsonApiSerializer,
    fieldMap: { conteudo: "filter[conteudo]" },
  });

  if (serverTable.isPending) return <TableSkeleton />;
  if (isMobile) return <CardList serverTable={serverTable} />;
  return <Table serverTable={serverTable} />;
};

export default ComentariosTable;
