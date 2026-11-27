import type { PapelOutputDto } from "@/core/application-services/types";

type Props = {
  papel: PapelOutputDto | undefined;
};

export const PapelFormPresenter = ({ papel }: Props) => ({
  form: {
    descricao: papel?.descricao ?? "",
  },
  selectOptions: {},
});

export type PapelFormViewModel = ReturnType<typeof PapelFormPresenter>;
