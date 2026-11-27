import type { EtapaOutputDto } from "@/core/application-services/types";

type Props = {
  etapas: EtapaOutputDto[];
};

const colunas = [
  { id: "descricao", titulo: "Descrição", ordenavel: true, filtro: "texto" },
  {
    id: "metodologia",
    titulo: "Metodologia",
    ordenavel: true,
    filtro: "texto",
  },
  { id: "ordem", titulo: "Ordem", ordenavel: true },
  { id: "duracao", titulo: "Duração", ordenavel: true },
] as const;

export const EtapaTablePresenter = ({ etapas }: Props) => ({
  colunas,
  linhas: etapas.map((etapa) => ({
    id: etapa.id,
    descricao: etapa.descricao,
    metodologia: etapa.metodologiaDescricao ?? "",
    ordem: etapa.ordem != null ? String(etapa.ordem) : "—",
    duracao: etapa.duracao != null ? `${etapa.duracao}d` : "—",
  })),
});

export type EtapaTableViewModel = ReturnType<typeof EtapaTablePresenter>;
