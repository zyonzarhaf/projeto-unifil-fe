import type {
  MetodologiaOutputDto,
  ProjetoOutputDto,
  StatusOutputDto,
} from "@/core/application-services/types";

type Props = {
  projeto: ProjetoOutputDto | undefined;
  metodologias: MetodologiaOutputDto[];
  status: StatusOutputDto[];
};

export const ProjetoFormPresenter = ({
  projeto,
  metodologias,
  status,
}: Props) => ({
  form: {
    metodologiaId:
      projeto?.metodologiaId != null ? String(projeto.metodologiaId) : "",
    statusId: projeto?.statusId != null ? String(projeto.statusId) : "",
    titulo: projeto?.titulo ?? "",
    descricao: projeto?.descricao ?? "",
    dataInicio: projeto?.dataInicio ?? "",
    dataFim: projeto?.dataFim ?? "",
    dataVencimento: projeto?.dataVencimento ?? "",
  },
  selectOptions: {
    metodologias: metodologias.map((m) => ({
      value: String(m.id),
      label: m.descricao,
    })),
    status: status.map((s) => ({ value: String(s.id), label: s.descricao })),
  },
});

export type ProjetoFormViewModel = ReturnType<typeof ProjetoFormPresenter>;
