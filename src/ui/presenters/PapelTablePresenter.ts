import type { PapelOutputDto } from "@/core/application-services/types";

type Props = {
  papeis: PapelOutputDto[];
};

const colunas = [
  { id: "descricao", titulo: "Descrição", ordenavel: true, filtro: "texto" },
] as const;

export const PapelTablePresenter = ({ papeis }: Props) => ({
  colunas,
  linhas: papeis.map((papel) => ({
    id: papel.id,
    descricao: papel.descricao,
  })),
});

export type PapelTableViewModel = ReturnType<typeof PapelTablePresenter>;
