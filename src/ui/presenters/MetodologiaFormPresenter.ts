import type { MetodologiaOutputDto } from "@/core/application-services/types";

type Props = {
  metodologia: MetodologiaOutputDto | undefined;
};

export const MetodologiaFormPresenter = ({ metodologia }: Props) => ({
  form: {
    descricao: metodologia?.descricao ?? "",
  },
  selectOptions: {},
});

export type MetodologiaFormViewModel = ReturnType<
  typeof MetodologiaFormPresenter
>;
