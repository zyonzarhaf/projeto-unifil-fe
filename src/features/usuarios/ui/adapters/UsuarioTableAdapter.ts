import type { TenantUsuario } from "@/application-services/TenantUsuarioRepository";
import type { Pagination } from "@/types";

type Props = {
  usuarios: TenantUsuario[];
  pagination: Pagination | undefined;
};

const UsuarioTableAdapter = ({ usuarios, pagination }: Props) => ({
  table: usuarios.map((u) => ({
    id: u.id,
    nome: [u.nome, u.sobrenome].filter(Boolean).join(" ") || "N/a",
    usuario: u.usuario ?? "N/a",
    email: u.email ?? "N/a",
  })),
  pagination,
});

export default UsuarioTableAdapter;
