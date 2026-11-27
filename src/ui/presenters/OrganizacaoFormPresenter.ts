import type { OrganizacaoOutputDto } from "@/core/application-services/types";

type Props = {
  organizacao: OrganizacaoOutputDto | undefined;
};

export const OrganizacaoFormPresenter = ({ organizacao }: Props) => ({
  form: {
    nome: organizacao?.nome ?? "",
    slug: organizacao?.slug ?? "",
    email: organizacao?.email ?? "",
    cpfCnpj: organizacao?.cpfCnpj ?? "",
  },
});

export type OrganizacaoFormViewModel = ReturnType<
  typeof OrganizacaoFormPresenter
>;
