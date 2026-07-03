import type { Metodologia } from "@/domain-model";
import type { Pagination } from "@/types";

type Props = {
  metodologias: Metodologia[];
  pagination: Pagination | undefined;
};

const MetodologiaTableAdapter = ({ metodologias, pagination }: Props) => ({
  table: metodologias.map((m) => ({
    id: m.id,
    descricao: m.descricao ?? "N/a",
  })),
  pagination,
  selectOptions: {},
});

export default MetodologiaTableAdapter;
