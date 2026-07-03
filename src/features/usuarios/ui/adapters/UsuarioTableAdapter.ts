import type { Pagination } from "@/types";

import type { Usuario } from "../../domain-model";

type UsuarioTableAdapterProps = {
  usuarios: Usuario[];
  pagination: Pagination | undefined;
};

const UsuarioTableAdapter = (props: UsuarioTableAdapterProps) => ({
  table: props.usuarios.map((usuario) => ({
    id: usuario.id,
    nome: usuario.nome ?? "N/a",
    sobrenome: usuario.sobrenome ?? "N/a",
    usuario: usuario.usuario ?? "N/a",
    email: usuario.email ?? "N/a",
  })),
  pagination: props.pagination,
  selectOptions: {},
});

export default UsuarioTableAdapter;
