import type { TarefaOutputDto } from "@/core/application-services/types";
import { toLocalDateString } from "@/ui/utils/formatters";

type Props = {
  tarefa: TarefaOutputDto | undefined;
};

export const TarefaDetailPresenter = ({ tarefa }: Props) => {
  if (!tarefa) return undefined;

  return {
    ...tarefa,
    dataInicio: tarefa.dataInicio ? toLocalDateString(tarefa.dataInicio) : null,
    dataFim: tarefa.dataFim ? toLocalDateString(tarefa.dataFim) : null,
  };
};

export type TarefaDetailViewModel = ReturnType<typeof TarefaDetailPresenter>;
