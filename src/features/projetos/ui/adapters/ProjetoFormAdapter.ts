import type { Metodologia, Projeto, Status } from "@/domain-model";
import { isoDateStringToLocalDateString } from "@/ui/utils/formatters";

type Props = {
  projeto: Projeto | undefined;
  metodologias: Metodologia[];
  status: Status[];
};

const ProjetoFormAdapter = ({ projeto, metodologias, status }: Props) => ({
  form: {
    metodologiaId: projeto?.metodologia?.id != null ? String(projeto.metodologia.id) : "",
    statusId: projeto?.status?.id != null ? String(projeto.status.id) : "",
    titulo: projeto?.titulo ?? "",
    descricao: projeto?.descricao ?? "",
    dataInicio: projeto?.dataInicio ? isoDateStringToLocalDateString(projeto.dataInicio, "yyyy-MM-dd") : "",
    dataFim: projeto?.dataFim ? isoDateStringToLocalDateString(projeto.dataFim, "yyyy-MM-dd") : "",
    dataVencimento: projeto?.dataVencimento ? isoDateStringToLocalDateString(projeto.dataVencimento, "yyyy-MM-dd") : "",
  },
  selectOptions: {
    metodologias: metodologias.map((m) => ({ value: String(m.id), label: m.descricao })),
    status: status.map((s) => ({ value: String(s.id), label: s.descricao })),
  },
});

export default ProjetoFormAdapter;
