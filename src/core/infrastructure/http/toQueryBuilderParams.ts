import type { Consulta } from "@/core/application-services/types";

type NomesNaApi<TFiltros, TCampoOrdenavel extends string> = {
  filtros: Record<keyof TFiltros, string>;
  ordenacao: Record<TCampoOrdenavel, string>;
};

export const toQueryBuilderParams = <
  TFiltros extends Record<string, unknown>,
  TCampoOrdenavel extends string,
>(
  {
    pagina,
    itensPorPagina,
    ordenacao,
    filtros,
  }: Consulta<TFiltros, TCampoOrdenavel>,
  nomes: NomesNaApi<TFiltros, TCampoOrdenavel>
) => {
  const params: Record<string, string | number> = {};

  if (pagina) params.page = pagina;
  if (itensPorPagina) params.per_page = itensPorPagina;
  if (ordenacao) {
    const prefixo = ordenacao.decrescente ? "-" : "";

    params.sort = `${prefixo}${nomes.ordenacao[ordenacao.campo]}`;
  }

  Object.entries(filtros ?? {}).forEach(([campo, valor]) => {
    if (valor === undefined || valor === "") return;

    params[`filter[${nomes.filtros[campo as keyof TFiltros]}]`] = Array.isArray(
      valor
    )
      ? valor.join(",")
      : String(valor);
  });

  return params;
};
