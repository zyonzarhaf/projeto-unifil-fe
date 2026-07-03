import type { Tarefa } from "@/domain-model";
import { toLocalDateString } from "@/ui/utils/formatters";

type Props = {
  tarefa: Tarefa | undefined;
};

const TarefaDetailAdapter = ({ tarefa }: Props) => {
  if (!tarefa) return undefined;

  return {
    ...tarefa,
    dataInicio: tarefa.dataInicio ? toLocalDateString(tarefa.dataInicio) : null,
    dataFim: tarefa.dataFim ? toLocalDateString(tarefa.dataFim) : null,
  };
};

export default TarefaDetailAdapter;
