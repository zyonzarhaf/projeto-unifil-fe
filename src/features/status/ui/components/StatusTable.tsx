import { useMediaQuery } from "@mantine/hooks";
import { createColumnHelper } from "@tanstack/react-table";
import { useMemo } from "react";

import { TableSkeleton } from "@/ui/components";
import { CardList, DefaultActionComponent, Table } from "@/ui/components/table";
import { useDIContainer } from "@/ui/context";
import jsonApiSerializer from "@/ui/hooks/jsonApiSerializer";
import useServerTable from "@/ui/hooks/useServerTable";

import StatusTableAdapter from "../adapters/StatusTableAdapter";
import { useStatus } from "../hooks";

type StatusRow = ReturnType<typeof StatusTableAdapter>["table"][number];
const columnHelper = createColumnHelper<StatusRow>();

const createColumns = (deleting: boolean, deleteFn: (...args: any) => void) => [
  columnHelper.accessor("descricao", {
    header: "Descrição",
    meta: { input: { type: "text" }, sortable: true },
  }),
  columnHelper.display({
    id: "acoes",
    header: "Ações",
    cell: (ctx) => (
      <DefaultActionComponent
        rowId={ctx.row.id}
        deleting={deleting}
        onDelete={deleteFn}
        entityName="o status"
      />
    ),
  }),
];

const StatusTable = () => {
  const isMobile = useMediaQuery("(max-width: 48em)");
  const statusRepository = useDIContainer("statusRepository");
  const { deleteStatusMutation } = useStatus({});

  const columns = useMemo(
    () => createColumns(deleteStatusMutation.isPending, deleteStatusMutation.mutate),
    [deleteStatusMutation.isPending, deleteStatusMutation.mutate]
  );

  const serverTable = useServerTable({
    columns,
    fetchMode: isMobile ? "manual" : "auto",
    getRowId: (row) => String(row.id),
    fetchFn: (params, signal) => statusRepository.findStatus(params, { signal }),
    adapter: (items, pag) => StatusTableAdapter({ statusList: items, pagination: pag }),
    serializer: jsonApiSerializer,
    fieldMap: { descricao: "filter[descricao]" },
  });

  if (serverTable.isPending) return <TableSkeleton />;
  if (isMobile) return <CardList serverTable={serverTable} />;
  return <Table serverTable={serverTable} />;
};

export default StatusTable;
