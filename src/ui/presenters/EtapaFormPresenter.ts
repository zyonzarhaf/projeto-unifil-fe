import type {
  EtapaOutputDto,
  MetodologiaOutputDto,
} from "@/core/application-services/types";

type Props = {
  etapa: EtapaOutputDto | undefined;
  metodologias: MetodologiaOutputDto[];
};

export const EtapaFormPresenter = ({ etapa, metodologias }: Props) => ({
  form: {
    descricao: etapa?.descricao ?? "",
    metodologiaId:
      etapa?.metodologiaId != null ? String(etapa.metodologiaId) : "",
    duracao: etapa?.duracao ?? "",
    ordem: etapa?.ordem ?? "",
  },
  selectOptions: {
    metodologias: metodologias.map((m) => ({
      value: String(m.id),
      label: m.descricao,
    })),
  },
});

export type EtapaFormViewModel = ReturnType<typeof EtapaFormPresenter>;
