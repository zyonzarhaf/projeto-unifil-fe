import type { OrganizacaoOutputDto } from "@/core/application-services/types";

type Props = {
  organizacoes: OrganizacaoOutputDto[];
};

const colunas = [
  { id: "nome", titulo: "Nome", ordenavel: true, filtro: "texto" },
  { id: "slug", titulo: "Slug", ordenavel: true, filtro: "texto" },
  { id: "email", titulo: "E-mail", ordenavel: true, filtro: "texto" },
  { id: "cpfCnpj", titulo: "CPF/CNPJ", ordenavel: false, filtro: "texto" },
] as const;

export const OrganizacaoTablePresenter = ({ organizacoes }: Props) => ({
  colunas,
  linhas: organizacoes.map((organizacao) => ({
    id: organizacao.id,
    nome: organizacao.nome,
    slug: organizacao.slug ?? "—",
    email: organizacao.email ?? "—",
    cpfCnpj: organizacao.cpfCnpj ?? "—",
  })),
});

export type OrganizacaoTableViewModel = ReturnType<
  typeof OrganizacaoTablePresenter
>;
