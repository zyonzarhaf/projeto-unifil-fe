import type { StatusOutputDto } from "@/core/application-services/types";

type Props = {
  statusList: StatusOutputDto[];
};

const colunas = [
  { id: "descricao", titulo: "Descrição", ordenavel: true, filtro: "texto" },
] as const;

export const StatusTablePresenter = ({ statusList }: Props) => ({
  colunas,
  linhas: statusList.map((status) => ({
    id: status.id,
    descricao: status.descricao,
  })),
});

export type StatusTableViewModel = ReturnType<typeof StatusTablePresenter>;
