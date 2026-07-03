import type { Papel } from "@/domain-model";
import type { Pagination } from "@/types";

type Props = {
  papeis: Papel[];
  pagination: Pagination | undefined;
};

const PapelTableAdapter = ({ papeis, pagination }: Props) => ({
  table: papeis.map((p) => ({
    id: p.id,
    descricao: p.descricao ?? "N/a",
  })),
  pagination,
  selectOptions: {},
});

export default PapelTableAdapter;
