import type { Projeto } from "@/domain-model";
import { isoDateStringToLocalDateString } from "@/ui/utils/formatters";

const fmt = (iso: string | null) =>
  iso != null ? isoDateStringToLocalDateString(iso, "dd/MM/yyyy") : null;

type Props = {
  projeto: Projeto | undefined;
};

const ProjetoDetailAdapter = ({ projeto }: Props) => {
  if (!projeto) return undefined;

  return {
    ...projeto,
    dataInicio: fmt(projeto.dataInicio),
    dataFim: fmt(projeto.dataFim),
    dataVencimento: fmt(projeto.dataVencimento),
    ...(projeto.tarefas && {
      tarefas: projeto.tarefas.map((t) => ({
        ...t,
        dataInicio: fmt(t.dataInicio),
        dataFim: fmt(t.dataFim),
        dataVencimento: fmt(t.dataVencimento),
      })),
    }),
  };
};

export default ProjetoDetailAdapter;
