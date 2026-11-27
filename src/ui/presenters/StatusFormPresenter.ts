import type { StatusOutputDto } from "@/core/application-services/types";

type Props = {
  status: StatusOutputDto | undefined;
};

export const StatusFormPresenter = ({ status }: Props) => ({
  form: {
    descricao: status?.descricao ?? "",
  },
  selectOptions: {},
});

export type StatusFormViewModel = ReturnType<typeof StatusFormPresenter>;
