import { useMediaQuery } from "@mantine/hooks";
import { createColumnHelper } from "@tanstack/react-table";
import { useMemo } from "react";

import { TableSkeleton } from "@/ui/components";
import { CardList, DefaultActionComponent, Table } from "@/ui/components/table";
import { useDIContainer } from "@/ui/context";
import jsonApiSerializer from "@/ui/hooks/jsonApiSerializer";
import useServerTable from "@/ui/hooks/useServerTable";

import PapelTableAdapter from "../adapters/PapelTableAdapter";
import { usePapel } from "../hooks";

type PapelRow = ReturnType<typeof PapelTableAdapter>["table"][number];
const columnHelper = createColumnHelper<PapelRow>();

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
        entityName="o papel"
      />
    ),
  }),
];

const PapeisTable = () => {
  const isMobile = useMediaQuery("(max-width: 48em)");
  const papelRepository = useDIContainer("papelRepository");
  const { deletePapelMutation } = usePapel({});

  const columns = useMemo(
    () => createColumns(deletePapelMutation.isPending, deletePapelMutation.mutate),
    [deletePapelMutation.isPending, deletePapelMutation.mutate]
  );

  const serverTable = useServerTable({
    columns,
    fetchMode: isMobile ? "manual" : "auto",
    getRowId: (row) => String(row.id),
    fetchFn: (params, signal) => papelRepository.findPapeis(params, { signal }),
    adapter: (items, pag) => PapelTableAdapter({ papeis: items, pagination: pag }),
    serializer: jsonApiSerializer,
    fieldMap: { descricao: "filter[descricao]" },
  });

  if (serverTable.isPending) return <TableSkeleton />;
  if (isMobile) return <CardList serverTable={serverTable} />;
  return <Table serverTable={serverTable} />;
};

export default PapeisTable;
