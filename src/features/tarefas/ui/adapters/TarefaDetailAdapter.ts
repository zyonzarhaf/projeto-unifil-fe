import type { Tarefa } from "@/domain-model";
import { isoDateStringToLocalDateString } from "@/ui/utils/formatters";

const fmt = (iso: string | null) =>
  iso != null ? isoDateStringToLocalDateString(iso, "dd/MM/yyyy") : null;

type Props = {
  tarefa: Tarefa | undefined;
};

const TarefaDetailAdapter = ({ tarefa }: Props) => {
  if (!tarefa) return undefined;

  return {
    ...tarefa,
    dataInicio: fmt(tarefa.dataInicio),
    dataFim: fmt(tarefa.dataFim),
    dataVencimento: fmt(tarefa.dataVencimento),
  };
};

export default TarefaDetailAdapter;
