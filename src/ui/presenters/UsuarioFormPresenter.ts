import type { UsuarioOutputDto } from "@/core/application-services/types";

type Props = {
  usuario: UsuarioOutputDto | undefined;
  // Organização do contexto; vínculo inicial de um usuário novo
  organizacaoId: number | null | undefined;
};

export const UsuarioFormPresenter = (props: Props) => {
  const { usuario, organizacaoId } = props;

  const organizacoesPapeis: { organizacaoId: string; papel: string | null }[] =
    usuario
      ? usuario.organizacoesPapeis.map((op) => ({
          organizacaoId: String(op.organizacaoId),
          papel: op.papel,
        }))
      : organizacaoId
        ? [{ organizacaoId: String(organizacaoId), papel: null }]
        : [];

  return {
    form: {
      nome: usuario?.nome ?? "",
      sobrenome: usuario?.sobrenome ?? "",
      usuario: usuario?.usuario ?? "",
      email: usuario?.email ?? "",
      senha: "",
      confirmacaoDaSenha: "",
      organizacoesPapeis,
    },
  };
};

export type UsuarioFormViewModel = ReturnType<typeof UsuarioFormPresenter>;
