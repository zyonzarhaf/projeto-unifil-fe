import type { OrganizacaoCtx } from "../../domain-model";

type Props = { organizacao: OrganizacaoCtx | undefined };

const OrganizacaoCtxCardAdapter = ({ organizacao }: Props) => ({
  card: {
    id: organizacao?.id ?? 0,
    nome: organizacao?.nome ?? "N/a",
    role: organizacao?.role ?? "N/a",
  },
});

export default OrganizacaoCtxCardAdapter;
