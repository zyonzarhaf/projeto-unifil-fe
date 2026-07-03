import type { Usuario } from "../../domain-model";

type UsuarioFormAdapterProps = {
  usuario: Usuario | undefined;
};

const UsuarioFormAdapter = (props: UsuarioFormAdapterProps) => {
  const { usuario } = props;
  return {
    form: {
      nome: usuario?.nome ?? "",
      sobrenome: usuario?.sobrenome ?? "",
      usuario: usuario?.usuario ?? "",
      email: usuario?.email ?? "",
      senha: "",
      confirmacaoDaSenha: "",
      organizacaoIds: usuario?.organizacoes?.map((o) => String(o.id)) ?? [],
      role: usuario?.role ?? null,
    },
  };
};

export default UsuarioFormAdapter;
