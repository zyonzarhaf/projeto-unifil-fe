import type {
  EtapaOutputDto,
  MetodologiaOutputDto,
} from "@/core/application-services/types";

type Props = {
  metodologia: MetodologiaOutputDto | undefined;
  etapas: EtapaOutputDto[];
};

export const MetodologiaDetailPresenter = ({ metodologia, etapas }: Props) => ({
  titulo: metodologia?.descricao ?? "Detalhe",
  etapas: [...etapas]
    .sort((a, b) => (a.ordem ?? 0) - (b.ordem ?? 0))
    .map((etapa, i) => ({
      id: etapa.id,
      posicao: i + 1,
      descricao: etapa.descricao,
      duracao: etapa.duracao != null ? `${etapa.duracao} dia(s)` : null,
    })),
});

export type MetodologiaDetailViewModel = ReturnType<
  typeof MetodologiaDetailPresenter
>;
