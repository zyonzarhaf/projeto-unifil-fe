import { QueryClient, QueryCache, MutationCache } from "@tanstack/react-query";

import type {
  CanonicalResponse,
  ComentarioConsultaInputDto,
  EtapaConsultaInputDto,
  MetodologiaConsultaInputDto,
  OrganizacaoConsultaInputDto,
  PapelConsultaInputDto,
  ProjetoConsultaInputDto,
  StatusConsultaInputDto,
  TarefaConsultaInputDto,
  UsuarioConsultaInputDto,
} from "@/core/application-services/types";
import type { CustomError } from "@/core/infrastructure/http/apiClient";

const isUnauthorizedError = (error: Error) => {
  const customError = error as unknown as CustomError;

  return customError.status === 401;
};

const handleGlobalError = (error: Error) => {
  if (isUnauthorizedError(error)) {
    window.location.href = "/";
  }
};

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: handleGlobalError,
  }),
  mutationCache: new MutationCache({
    onError: handleGlobalError,
  }),
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 30,
    },
  },
});

export const getNextPageParam = <T>(lastPage: CanonicalResponse<T>) =>
  lastPage.pagination && lastPage.pagination.page < lastPage.pagination.lastPage
    ? lastPage.pagination.page + 1
    : undefined;

type Id = string | undefined;

type ConsultaInputDtoPorEntidade = {
  comentario: ComentarioConsultaInputDto;
  etapa: EtapaConsultaInputDto;
  metodologia: MetodologiaConsultaInputDto;
  organizacao: OrganizacaoConsultaInputDto;
  papel: PapelConsultaInputDto;
  projeto: ProjetoConsultaInputDto;
  status: StatusConsultaInputDto;
  tarefa: TarefaConsultaInputDto;
  usuario: UsuarioConsultaInputDto;
};

type Entidade = keyof ConsultaInputDtoPorEntidade;
type ListaDaSessao = "organizacoes" | "projetos";
type ContextoDaSessao = "organizacao" | "projeto";

/*
 * Assim como no contêiner de dependências, o registro fica preso na closure:
 * o consumer só pede keys pelas funções e recebe sempre um array novo.
 * Invalidar um prefixo atinge todas as keys que começam com ele:
 * `listas` cobre `lista` e `infinite`; `detalhes` cobre todo `detalhe`.
 */
const createQueryKeys = () => {
  // Status tem singular e plural iguais: `listas` também cobre `detalhe`
  const nomes: Record<Entidade, { plural: string; singular: string }> = {
    comentario: { plural: "comentarios", singular: "comentario" },
    etapa: { plural: "etapas", singular: "etapa" },
    metodologia: { plural: "metodologias", singular: "metodologia" },
    organizacao: { plural: "organizacoes", singular: "organizacao" },
    papel: { plural: "papeis", singular: "papel" },
    projeto: { plural: "projetos", singular: "projeto" },
    status: { plural: "status", singular: "status" },
    tarefa: { plural: "tarefas", singular: "tarefa" },
    usuario: { plural: "usuarios", singular: "usuario" },
  };

  // O que sobrevive a cada troca de contexto da sessão; todo o resto é removido
  // do cache.
  // Trocar de organização invalida os projetos (são da organização anterior);
  // trocar de projeto não muda a organização
  const sobreviventes: Record<ContextoDaSessao, ListaDaSessao[]> = {
    organizacao: ["organizacoes"],
    projeto: ["organizacoes", "projetos"],
  };

  const sessao = (lista: ListaDaSessao) => ["sessao", lista];

  return {
    listas: (entidade: Entidade) => [nomes[entidade].plural],
    lista: <TEntidade extends Entidade>(
      entidade: TEntidade,
      consulta?: ConsultaInputDtoPorEntidade[TEntidade]
    ) => [nomes[entidade].plural, consulta],
    infinite: <TEntidade extends Entidade>(
      entidade: TEntidade,
      consulta?: ConsultaInputDtoPorEntidade[TEntidade]
    ) => [nomes[entidade].plural, "infinite", consulta],
    detalhes: (entidade: Entidade) => [nomes[entidade].singular],
    detalhe: (entidade: Entidade, id: Id) => [nomes[entidade].singular, id],
    // Canvas do projeto da sessão: a troca de projeto limpa o cache
    canvas: () => ["canvas"],
    dashboard: () => ["dashboard"],
    sessao,
    sobreviveATroca: (contexto: ContextoDaSessao) =>
      sobreviventes[contexto].map(sessao),
  };
};

export const queryKeys = createQueryKeys();
