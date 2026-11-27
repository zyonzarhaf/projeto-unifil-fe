import type { ProjetoOutputDto } from "@/core/application-services/types";
import { toLocalDateString } from "@/ui/utils/formatters";

type Props = {
  projeto: ProjetoOutputDto | undefined;
};

export const ProjetoDetailPresenter = ({ projeto }: Props) => {
  if (!projeto) return undefined;

  return {
    ...projeto,
    dataInicio: projeto.dataInicio
      ? toLocalDateString(projeto.dataInicio)
      : null,
    dataFim: projeto.dataFim ? toLocalDateString(projeto.dataFim) : null,
    dataVencimento: projeto.dataVencimento
      ? toLocalDateString(projeto.dataVencimento)
      : null,
  };
};

export type ProjetoDetailViewModel = ReturnType<typeof ProjetoDetailPresenter>;
