import { useMediaQuery } from "@mantine/hooks";
import { createColumnHelper } from "@tanstack/react-table";
import { useMemo } from "react";

import { TableSkeleton } from "@/ui/components";
import { CardList, DefaultActionComponent, Table } from "@/ui/components/table";
import { useDIContainer } from "@/ui/context";
import jsonApiSerializer from "@/ui/hooks/jsonApiSerializer";
import useServerTable from "@/ui/hooks/useServerTable";

import EtapaTableAdapter from "../adapters/EtapaTableAdapter";
import { useEtapa } from "../hooks";

type EtapaRow = ReturnType<typeof EtapaTableAdapter>["table"][number];
const columnHelper = createColumnHelper<EtapaRow>();

const createColumns = (deleting: boolean, deleteFn: (...args: any) => void) => [
  columnHelper.accessor("descricao", {
    header: "Descrição",
    meta: { input: { type: "text" }, sortable: true },
  }),
  columnHelper.accessor("metodologiaDescricao", {
    header: "Metodologia",
    meta: { input: { type: "text" }, sortable: true },
  }),
  columnHelper.accessor("ordem", {
    header: "Ordem",
    meta: { sortable: true },
  }),
  columnHelper.accessor("duracao", {
    header: "Duração",
    meta: { sortable: true },
  }),
  columnHelper.display({
    id: "acoes",
    header: "Ações",
    cell: (ctx) => (
      <DefaultActionComponent
        rowId={ctx.row.id}
        deleting={deleting}
        onDelete={deleteFn}
        entityName="a etapa"
      />
    ),
  }),
];

const EtapasTable = () => {
  const isMobile = useMediaQuery("(max-width: 48em)");
  const etapaRepository = useDIContainer("etapaRepository");
  const { deleteEtapaMutation } = useEtapa({});

  const columns = useMemo(
    () => createColumns(deleteEtapaMutation.isPending, deleteEtapaMutation.mutate),
    [deleteEtapaMutation.isPending, deleteEtapaMutation.mutate]
  );

  const serverTable = useServerTable({
    columns,
    fetchMode: isMobile ? "manual" : "auto",
    getRowId: (row) => String(row.id),
    fetchFn: (params, signal) => etapaRepository.findEtapas(params, { signal }),
    adapter: (items, pag) => EtapaTableAdapter({ etapas: items, pagination: pag }),
    serializer: jsonApiSerializer,
    fieldMap: {
      descricao: "filter[descricao]",
      metodologiaDescricao: "filter[metodologia_descricao]",
    },
  });

  if (serverTable.isPending) return <TableSkeleton />;
  if (isMobile) return <CardList serverTable={serverTable} />;
  return <Table serverTable={serverTable} />;
};

export default EtapasTable;
