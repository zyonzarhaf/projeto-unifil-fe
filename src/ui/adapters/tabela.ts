import type {
  ColumnDef,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";

import type { ConsultaInputDto } from "@/core/application-services/types";

type EstadoDaTabela<TFiltros> = {
  // Ausente quando a tabela pagina no cliente
  paginacao?: PaginationState | undefined;
  ordenacao: SortingState;
  filtros: TFiltros;
};

// O id da coluna é a chave da linha e também o campo de ordenação e de filtro
// enviado na consulta
type Coluna<TLinha> = {
  id: keyof TLinha & string;
  titulo: string;
  ordenavel: boolean;
  filtro?: "texto";
  // Texto cortado com reticências ou lista de etiquetas; ausente, texto inteiro
  exibicao?: "truncada" | "etiquetas";
};

type ViewModelDaTabela<TLinha> = {
  colunas: readonly Coluna<NoInfer<TLinha>>[];
  linhas: readonly TLinha[];
};

export const tabela = {
  // A tabela ordena por uma coluna só (enableMultiSort desligado)
  toConsultaInputDto: <TFiltros>({
    paginacao,
    ordenacao: [colunaOrdenada],
    filtros,
  }: EstadoDaTabela<TFiltros>): ConsultaInputDto<TFiltros> => ({
    pagina: paginacao && paginacao.pageIndex + 1,
    itensPorPagina: paginacao?.pageSize,
    ordenacao: colunaOrdenada && {
      campo: colunaOrdenada.id,
      decrescente: colunaOrdenada.desc,
    },
    filtros,
  }),

  toColumnDefs: <TLinha>({
    colunas,
  }: ViewModelDaTabela<TLinha>): ColumnDef<TLinha>[] =>
    colunas.map((coluna) => ({
      id: coluna.id,
      header: coluna.titulo,
      accessorFn: (linha) => linha[coluna.id],
      enableSorting: coluna.ordenavel,
      meta: {
        ...(coluna.filtro && { filtro: coluna.filtro }),
        ...(coluna.exibicao && { exibicao: coluna.exibicao }),
      },
    })),
};
