import type { Projeto } from "@/domain-model";
import type { Pagination } from "@/types";
import { toLocalDateString } from "@/ui/utils/formatters";

type Props = {
  projetos: Projeto[];
  pagination: Pagination | undefined;
};

const ProjetoTableAdapter = ({ projetos, pagination }: Props) => ({
  table: projetos.map((p) => ({
    id: p.id,
    titulo: p.titulo ?? "N/a",
    status: p.statusDescricao ?? "N/a",
    metodologia: p.metodologiaDescricao ?? "N/a",
    tarefasCount: p.tarefasCount ?? 0,
    dataVencimento: p.dataVencimento != null
      ? (toLocalDateString(p.dataVencimento) ?? "N/a")
      : "N/a",
  })),
  pagination,
  selectOptions: {},
});

export default ProjetoTableAdapter;
