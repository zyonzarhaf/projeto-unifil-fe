import type { Tarefa } from "@/domain-model";
import type { Pagination } from "@/types";
import { isoDateStringToLocalDateString } from "@/ui/utils/formatters";

type Props = {
  tarefas: Tarefa[];
  pagination: Pagination | undefined;
};

const TarefaTableAdapter = ({ tarefas, pagination }: Props) => ({
  table: tarefas.map((t) => ({
    id: t.id,
    titulo: t.titulo ?? "N/a",
    projeto: t.projeto?.titulo ?? "N/a",
    status: t.status?.descricao ?? "N/a",
    dataVencimento: t.dataVencimento != null ? isoDateStringToLocalDateString(t.dataVencimento, "dd/MM/yyyy") : "N/a",
  })),
  pagination,
  selectOptions: {},
});

export default TarefaTableAdapter;
