import type { Metodologia, Projeto, Status } from "@/domain-model";

type Props = {
  projeto: Projeto | undefined;
  metodologias: Metodologia[];
  status: Status[];
};

const ProjetoFormAdapter = ({ projeto, metodologias, status }: Props) => ({
  form: {
    metodologiaId: projeto?.metodologiaId != null ? String(projeto.metodologiaId) : "",
    statusId: projeto?.statusId != null ? String(projeto.statusId) : "",
    titulo: projeto?.titulo ?? "",
    descricao: projeto?.descricao ?? "",
    dataInicio: projeto?.dataInicio ?? "",
    dataFim: projeto?.dataFim ?? "",
    dataVencimento: projeto?.dataVencimento ?? "",
  },
  selectOptions: {
    metodologias: metodologias.map((m) => ({ value: String(m.id), label: m.descricao })),
    status: status.map((s) => ({ value: String(s.id), label: s.descricao })),
  },
});

export default ProjetoFormAdapter;
