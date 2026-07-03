import type { Projeto } from "@/domain-model";
import { toLocalDateString } from "@/ui/utils/formatters";

type Props = {
  projeto: Projeto | undefined;
};

const ProjetoDetailAdapter = ({ projeto }: Props) => {
  if (!projeto) return undefined;

  return {
    ...projeto,
    dataInicio: projeto.dataInicio ? toLocalDateString(projeto.dataInicio) : null,
    dataFim: projeto.dataFim ? toLocalDateString(projeto.dataFim) : null,
    dataVencimento: projeto.dataVencimento ? toLocalDateString(projeto.dataVencimento) : null,
  };
};

export default ProjetoDetailAdapter;
