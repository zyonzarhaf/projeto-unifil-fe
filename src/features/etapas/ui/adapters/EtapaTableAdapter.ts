import type { Etapa } from "@/domain-model";
import type { Pagination } from "@/types";

type Props = {
  etapas: Etapa[];
  pagination: Pagination | undefined;
};

const EtapaTableAdapter = ({ etapas, pagination }: Props) => ({
  table: etapas.map((e) => ({
    id: e.id,
    descricao: e.descricao ?? "N/a",
    metodologia: e.metodologiaId != null ? String(e.metodologiaId) : "N/a",
    ordem: e.ordem ?? "—",
    duracao: e.duracao != null ? `${e.duracao}d` : "—",
  })),
  pagination,
  selectOptions: {},
});

export default EtapaTableAdapter;
