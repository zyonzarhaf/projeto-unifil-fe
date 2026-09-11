import { Group } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { createColumnHelper } from "@tanstack/react-table";
import { useMemo } from "react";

import { DeleteButton, EditButton, TableSkeleton, ViewButton } from "@/ui/components";
import { CardList, Table } from "@/ui/components/table";
import { useDIContainer } from "@/ui/context";
import jsonApiSerializer from "@/ui/hooks/jsonApiSerializer";
import useServerTable from "@/ui/hooks/useServerTable";

import MetodologiaTableAdapter from "../adapters/MetodologiaTableAdapter";
import { useMetodologia } from "../hooks";

type MetodologiaRow = ReturnType<typeof MetodologiaTableAdapter>["table"][number];
const columnHelper = createColumnHelper<MetodologiaRow>();

const createColumns = (deleting: boolean, deleteFn: (...args: any) => void) => [
  columnHelper.accessor("descricao", {
    header: "Descrição",
    meta: { input: { type: "text" }, sortable: true },
  }),
  columnHelper.display({
    id: "acoes",
    header: "Ações",
    cell: (ctx) => (
      <Group gap={0} wrap="nowrap" justify="center">
        <ViewButton to={`/metodologias/${ctx.row.id}`} />
        <EditButton to={`/metodologias/${ctx.row.id}/editar`} />
        <DeleteButton
          target={Number(ctx.row.id)}
          deleting={deleting}
          onConfirm={deleteFn}
          entityName="a metodologia"
        />
      </Group>
    ),
  }),
];

const MetodologiasTable = () => {
  const isMobile = useMediaQuery("(max-width: 48em)");
  const metodologiaRepository = useDIContainer("metodologiaRepository");
  const { deleteMetodologiaMutation } = useMetodologia({});

  const columns = useMemo(
    () => createColumns(deleteMetodologiaMutation.isPending, deleteMetodologiaMutation.mutate),
    [deleteMetodologiaMutation.isPending, deleteMetodologiaMutation.mutate]
  );

  const serverTable = useServerTable({
    columns,
    fetchMode: isMobile ? "manual" : "auto",
    getRowId: (row) => String(row.id),
    fetchFn: (params, signal) => metodologiaRepository.findMetodologias(params, { signal }),
    adapter: (items, pag) => MetodologiaTableAdapter({ metodologias: items, pagination: pag }),
    serializer: jsonApiSerializer,
    fieldMap: { descricao: "filter[descricao]" },
  });

  if (serverTable.isPending) return <TableSkeleton />;
  if (isMobile) return <CardList serverTable={serverTable} />;
  return <Table serverTable={serverTable} />;
};

export default MetodologiasTable;
