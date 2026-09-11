import { useMediaQuery } from "@mantine/hooks";
import { createColumnHelper } from "@tanstack/react-table";
import { useMemo } from "react";

import { TableSkeleton } from "@/ui/components";
import { CardList, DefaultActionComponent, Table } from "@/ui/components/table";
import { useDIContainer } from "@/ui/context";
import jsonApiSerializer from "@/ui/hooks/jsonApiSerializer";
import useServerTable from "@/ui/hooks/useServerTable";

import { UsuarioTableAdapter } from "../adapters";
import { useUsuario } from "../hooks";

type UsuarioRow = ReturnType<typeof UsuarioTableAdapter>["table"][number];
const columnHelper = createColumnHelper<UsuarioRow>();

const createColumns = (deleting: boolean, deleteFn: (...args: any) => void) => [
  columnHelper.accessor("nome", {
    header: "Nome",
    meta: { input: { type: "text" }, sortable: true },
  }),
  columnHelper.accessor("sobrenome", {
    header: "Sobrenome",
    meta: { input: { type: "text" }, sortable: true },
  }),
  columnHelper.accessor("usuario", {
    header: "Usuário",
    meta: { input: { type: "text" }, sortable: true },
  }),
  columnHelper.accessor("email", {
    header: "E-mail",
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
        entityName="o usuário"
      />
    ),
  }),
];

const UsuariosTable = () => {
  const isMobile = useMediaQuery("(max-width: 48em)");
  const usuarioRepository = useDIContainer("usuarioRepository");
  const { deleteUsuarioMutation } = useUsuario({});

  const columns = useMemo(
    () => createColumns(deleteUsuarioMutation.isPending, deleteUsuarioMutation.mutate),
    [deleteUsuarioMutation.isPending, deleteUsuarioMutation.mutate]
  );

  const serverTable = useServerTable({
    columns,
    fetchMode: isMobile ? "manual" : "auto",
    getRowId: (row) => String(row.id),
    fetchFn: (params, signal) => usuarioRepository.findUsuarios(params, { signal }),
    adapter: (items, pag) => UsuarioTableAdapter({ usuarios: items, pagination: pag }),
    serializer: jsonApiSerializer,
    fieldMap: {
      nome: "filter[nome]",
      sobrenome: "filter[sobrenome]",
      usuario: "filter[usuario]",
      email: "filter[email]",
    },
  });

  if (serverTable.isPending) return <TableSkeleton />;
  if (isMobile) return <CardList serverTable={serverTable} />;
  return <Table serverTable={serverTable} />;
};

export default UsuariosTable;
