import type { MetodologiaOutputDto } from "@/core/application-services/types";

type Props = {
  metodologias: MetodologiaOutputDto[];
};

// Acima disso a lista de etapas termina em reticências
const maximoDeEtiquetas = 3;

const colunas = [
  { id: "descricao", titulo: "Descrição", ordenavel: true, filtro: "texto" },
  {
    id: "etapas",
    titulo: "Etapas",
    ordenavel: false,
    exibicao: "etiquetas",
  },
] as const;

export const MetodologiaTablePresenter = ({ metodologias }: Props) => ({
  colunas,
  linhas: metodologias.map((metodologia) => ({
    id: metodologia.id,
    descricao: metodologia.descricao,
    etapas: {
      etiquetas: metodologia.etapasDescricoes.slice(0, maximoDeEtiquetas),
      excedentes: Math.max(
        metodologia.etapasDescricoes.length - maximoDeEtiquetas,
        0
      ),
    },
  })),
});

export type MetodologiaTableViewModel = ReturnType<
  typeof MetodologiaTablePresenter
>;
