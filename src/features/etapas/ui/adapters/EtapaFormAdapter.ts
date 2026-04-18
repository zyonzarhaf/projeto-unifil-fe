import type { Etapa, Metodologia } from "@/domain-model";

type Props = {
  etapa: Etapa | undefined;
  metodologias: Metodologia[];
};

const EtapaFormAdapter = ({ etapa, metodologias }: Props) => ({
  form: {
    descricao: etapa?.descricao ?? "",
    metodologiaId: etapa?.metodologia?.id != null ? String(etapa.metodologia.id) : (etapa?.metodologiaId != null ? String(etapa.metodologiaId) : ""),
    duracao: etapa?.duracao ?? "",
    ordem: etapa?.ordem ?? "",
  },
  selectOptions: {
    metodologias: metodologias.map((m) => ({ value: String(m.id), label: m.descricao })),
  },
});

export default EtapaFormAdapter;
