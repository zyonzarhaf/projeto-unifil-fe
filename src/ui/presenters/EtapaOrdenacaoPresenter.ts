import type { EtapaOutputDto } from "@/core/application-services/types";

type Props = {
  // Etapa em edição; nulo no cadastro
  etapaId: number | null;
  descricaoAtual: string;
  // Etapas gravadas da metodologia selecionada no formulário
  etapas: EtapaOutputDto[];
  // Etapas preenchidas e guardadas só na tela até o save; a chave de cada uma
  // é também a chave dela na ordem
  rascunhos: { chave: string; descricao: string; duracao: number | null }[];
  // Ordem escolhida pelo usuário, pelas chaves dos itens. Ausente, vale a
  // ordem gravada
  ordem: string[] | undefined;
};

const chaveDaGravada = (id: number) => `gravada:${id}`;

type ItemDaOrdem = {
  chave: string;
  descricao: string;
  detalhe: string | null;
} & (
  | { tipo: "atual" | "rascunho"; etapaId: null }
  | { tipo: "gravada"; etapaId: number; ordemGravada: number | null }
);
const chaveDaAtual = "atual";

// Etapas sem ordem ficam no fim
const porOrdem = (a: EtapaOutputDto, b: EtapaOutputDto) =>
  (a.ordem ?? Infinity) - (b.ordem ?? Infinity) || a.id - b.id;

const duracao = (dias: number | null) =>
  dias != null ? `${dias} dia(s)` : null;

export const EtapaOrdenacaoPresenter = ({
  etapaId,
  descricaoAtual,
  etapas,
  rascunhos,
  ordem,
}: Props) => {
  const ordenadas = [...etapas].sort(porOrdem);
  const demais = ordenadas.filter((etapa) => etapa.id !== etapaId);
  const posicaoGravada = ordenadas.findIndex((etapa) => etapa.id === etapaId);

  // A etapa em edição mantém a posição; a nova, ou vinda de outra metodologia,
  // entra no fim. Rascunhos ficam antes dela, na ordem em que foram criados
  const padrao = [
    ...demais.map((etapa) => chaveDaGravada(etapa.id)),
    ...rascunhos.map((rascunho) => rascunho.chave),
  ];
  padrao.splice(
    posicaoGravada === -1 ? padrao.length : posicaoGravada,
    0,
    chaveDaAtual
  );

  // A ordem escolhida perde o que saiu (rascunho removido) e recebe no fim o
  // que surgiu depois (etapa gravada por outra pessoa)
  const validas = new Set(padrao);
  const mantidas = (ordem ?? padrao).filter((chave) => validas.has(chave));
  const chaves = [
    ...mantidas,
    ...padrao.filter((chave) => !mantidas.includes(chave)),
  ];

  const gravadas = new Map(demais.map((e) => [chaveDaGravada(e.id), e]));
  const porRascunho = new Map(rascunhos.map((r) => [r.chave, r]));

  return {
    ordem: chaves,
    // Lugar da etapa do formulário na ordem
    chaveDaAtual,
    itens: chaves.flatMap((chave): ItemDaOrdem[] => {
      if (chave === chaveDaAtual) {
        return [
          {
            chave,
            descricao: descricaoAtual.trim() || "Nova etapa",
            detalhe: "Etapa do formulário",
            tipo: "atual",
            etapaId: null,
          },
        ];
      }

      const rascunho = porRascunho.get(chave);
      if (rascunho) {
        return [
          {
            chave,
            descricao: rascunho.descricao,
            detalhe: duracao(rascunho.duracao),
            tipo: "rascunho",
            etapaId: null,
          },
        ];
      }

      const etapa = gravadas.get(chave);
      if (!etapa) return [];

      return [
        {
          chave,
          descricao: etapa.descricao,
          detalhe: duracao(etapa.duracao),
          tipo: "gravada",
          etapaId: etapa.id,
          ordemGravada: etapa.ordem,
        },
      ];
    }),
  };
};

export type EtapaOrdenacaoViewModel = ReturnType<
  typeof EtapaOrdenacaoPresenter
>;
