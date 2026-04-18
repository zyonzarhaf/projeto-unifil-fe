import type { TenantUsuario } from "@/application-services/TenantUsuarioRepository";

type Props = {
  usuario: TenantUsuario | undefined;
};

const UsuarioFormAdapter = ({ usuario }: Props) => ({
  form: {
    nome: usuario?.nome ?? "",
    sobrenome: usuario?.sobrenome ?? "",
    usuario: usuario?.usuario ?? "",
    email: usuario?.email ?? "",
    password: "",
    password_confirmation: "",
  },
  selectOptions: {},
});

export default UsuarioFormAdapter;
