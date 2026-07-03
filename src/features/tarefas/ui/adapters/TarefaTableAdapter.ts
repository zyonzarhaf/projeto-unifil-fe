import type { Tarefa } from "@/domain-model";
import type { Pagination } from "@/types";

type Props = {
  tarefas: Tarefa[];
  pagination: Pagination | undefined;
};

const TarefaTableAdapter = ({ tarefas, pagination }: Props) => ({
  table: tarefas.map((t) => ({
    id: t.id,
    titulo: t.titulo ?? "N/a",
    projeto: t.projetoTitulo ?? "N/a",
    status: t.statusDescricao ?? "N/a",
  })),
  pagination,
  selectOptions: {},
});

export default TarefaTableAdapter;
