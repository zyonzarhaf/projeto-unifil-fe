import type { Projeto } from "@/domain-model";
import type { Pagination } from "@/types";
import { isoDateStringToLocalDateString } from "@/ui/utils/formatters";

type Props = {
  projetos: Projeto[];
  pagination: Pagination | undefined;
};

const ProjetoTableAdapter = ({ projetos, pagination }: Props) => ({
  table: projetos.map((p) => ({
    id: p.id,
    titulo: p.titulo ?? "N/a",
    status: p.status?.descricao ?? "N/a",
    metodologia: p.metodologia?.descricao ?? "N/a",
    tarefasCount: p.tarefasCount ?? 0,
    dataVencimento: p.dataVencimento != null ? isoDateStringToLocalDateString(p.dataVencimento, "dd/MM/yyyy") : "N/a",
  })),
  pagination,
  selectOptions: {},
});

export default ProjetoTableAdapter;
