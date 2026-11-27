import { notifications } from "@mantine/notifications";
import {
  useInfiniteQuery,
  useMutation,
  useQueries,
  useQuery,
  useQueryClient,
  type UseQueryResult,
} from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState } from "react";

import { queryKeys } from "@/config/reactQuery";
import type {
  CanvasInputDto,
  CanvasNodeOutputDto,
  Pagination,
  ParticipanteDoCanvasOutputDto,
  PontoDoCanvasOutputDto,
  PosicaoDeNoOutputDto,
  SessaoDoCanvasOutputDto,
} from "@/core/application-services/types";
import { useAppDependenciesContainer } from "@/ui/context/useAppDependenciesContainer";
import type { ListaDeEntidadesDoCanvas } from "@/ui/presenters/CanvasEntidadesPresenter";

type QueryConfig = { enabled: boolean };

type EntidadeDoCanvas = NonNullable<CanvasNodeOutputDto["entityType"]>;

type Options = {
  canvas?: QueryConfig;
  // Entidades que os nós vinculam, pelos ids de cada tipo
  vinculadas?: {
    enabled: boolean;
    ids: Partial<Record<EntidadeDoCanvas, number[]>>;
  };
  // Busca do seletor de associação, no tipo escolhido
  busca?: { entidade: EntidadeDoCanvas | null; termo: string };
  // Presença, avisos e edição ao vivo do canvas do projeto. aoMoverNos recebe
  // os nós que outra pessoa está arrastando
  tempoReal?: {
    enabled: boolean;
    projetoId: number | null;
    usuarioId: number | null;
    aoMoverNos?: (posicoes: PosicaoDeNoOutputDto[]) => void;
  };
};

// Cursor e arrasto: no máximo um aviso a cada intervalo, sempre com o último
// valor
const intervaloDeEnvio = 50;

const criarEnvioEspacado = <T>(enviar: (valor: T) => void) => {
  let ultimoEnvio = 0;
  let proximo: { valor: T } | null = null;
  let timer: ReturnType<typeof setTimeout> | null = null;

  const disparar = () => {
    timer = null;
    if (!proximo) return;

    enviar(proximo.valor);
    proximo = null;
    ultimoEnvio = Date.now();
  };

  return {
    agendar: (valor: T) => {
      proximo = { valor };
      if (timer) return;

      const espera = Math.max(0, intervaloDeEnvio - (Date.now() - ultimoEnvio));
      timer = setTimeout(disparar, espera);
    },
    cancelar: () => {
      if (timer) clearTimeout(timer);
      timer = null;
      proximo = null;
    },
  };
};

// Entidades que nós do canvas vinculam e que o cache guarda
const entidadesDoCanvas: Record<EntidadeDoCanvas, true> = {
  etapa: true,
  metodologia: true,
  papel: true,
  projeto: true,
  status: true,
  tarefa: true,
  usuario: true,
};

const isEntidadeDoCanvas = (tipo: string): tipo is EntidadeDoCanvas =>
  Object.hasOwn(entidadesDoCanvas, tipo);

type PaginaDoCanvas = {
  lista: ListaDeEntidadesDoCanvas;
  pagination?: Pagination | undefined;
};

const proximaPagina = ({ pagination }: PaginaDoCanvas) =>
  pagination && pagination.page < pagination.lastPage
    ? pagination.page + 1
    : undefined;

// Fora do hook: a referência estável deixa o useQueries reaproveitar o
// resultado enquanto nenhuma listagem muda
const juntarListas = (resultados: UseQueryResult<ListaDeEntidadesDoCanvas>[]) =>
  resultados.flatMap((resultado) => (resultado.data ? [resultado.data] : []));

// 422 do save: os erros vêm por campo (operacoes.0.dados.titulo...)
const toMensagemDeErro = (error: Error) => {
  const { message, validation } = error as {
    message?: string | null;
    validation?: Record<string, string[]>;
  };
  const detalhes = Object.values(validation ?? {}).flat();

  return [message, ...detalhes].filter(Boolean).join(" ");
};

export const useCanvas = ({
  canvas = { enabled: false },
  vinculadas = { enabled: false, ids: {} },
  busca = { entidade: null, termo: "" },
  tempoReal = { enabled: false, projetoId: null, usuarioId: null },
}: Options = {}) => {
  const appDependenciesContainer = useAppDependenciesContainer();
  const acompanharCanvas = appDependenciesContainer.resolve("acompanharCanvas");
  const listarEtapas = appDependenciesContainer.resolve("listarEtapas");
  const listarMetodologias =
    appDependenciesContainer.resolve("listarMetodologias");
  const listarPapeis = appDependenciesContainer.resolve("listarPapeis");
  const listarProjetos = appDependenciesContainer.resolve("listarProjetos");
  const listarStatus = appDependenciesContainer.resolve("listarStatus");
  const listarTarefas = appDependenciesContainer.resolve("listarTarefas");
  const listarUsuarios = appDependenciesContainer.resolve("listarUsuarios");
  const obterCanvas = appDependenciesContainer.resolve("obterCanvas");
  const salvarCanvas = appDependenciesContainer.resolve("salvarCanvas");
  const queryClient = useQueryClient();

  const [participantes, setParticipantes] = useState<
    ParticipanteDoCanvasOutputDto[]
  >([]);
  // Último save feito por outra pessoa; muda a cada aviso
  const [salvoPorOutro, setSalvoPorOutro] = useState<{
    usuarioId: number;
    em: number;
  } | null>(null);
  // Cursor de cada participante, pelo id do usuário
  const [cursores, setCursores] = useState<
    Record<number, PontoDoCanvasOutputDto>
  >({});

  // Criada pelo efeito que entra no canal, com os envios espaçados dela
  const sessao = useRef<{
    canal: SessaoDoCanvasOutputDto;
    cursor: ReturnType<typeof criarEnvioEspacado<PontoDoCanvasOutputDto>>;
    posicoes: ReturnType<typeof criarEnvioEspacado<PosicaoDeNoOutputDto[]>>;
  } | null>(null);
  // O callback muda a cada render; a assinatura do canal não
  const aoMoverNos = useRef(tempoReal.aoMoverNos);
  useEffect(() => {
    aoMoverNos.current = tempoReal.aoMoverNos;
  });

  const canvasQuery = useQuery({
    queryKey: queryKeys.canvas(),
    queryFn: () => obterCanvas(),
    enabled: canvas.enabled,
  });

  // Mesma listagem de cada entidade, por ids (nós vinculados) ou por termo
  // (seletor de associação). Os ids pedem uma página do tamanho da lista
  const listarDoCanvas = async (
    entidade: EntidadeDoCanvas,
    { ids, termo }: { ids?: number[]; termo?: string },
    pagina?: number
  ): Promise<PaginaDoCanvas> => {
    const consulta = {
      pagina,
      itensPorPagina: ids ? Math.max(ids.length, 15) : undefined,
    };
    const busca = termo || undefined;

    switch (entidade) {
      case "etapa": {
        const r = await listarEtapas({
          ...consulta,
          filtros: { id: ids, descricao: busca },
        });
        return {
          lista: { entidade, itens: r.items },
          pagination: r.pagination,
        };
      }
      case "metodologia": {
        const r = await listarMetodologias({
          ...consulta,
          filtros: { id: ids, descricao: busca },
        });
        return {
          lista: { entidade, itens: r.items },
          pagination: r.pagination,
        };
      }
      case "papel": {
        const r = await listarPapeis({
          ...consulta,
          filtros: { id: ids, descricao: busca },
        });
        return {
          lista: { entidade, itens: r.items },
          pagination: r.pagination,
        };
      }
      case "projeto": {
        const r = await listarProjetos({
          ...consulta,
          filtros: { id: ids, titulo: busca },
        });
        return {
          lista: { entidade, itens: r.items },
          pagination: r.pagination,
        };
      }
      case "status": {
        const r = await listarStatus({
          ...consulta,
          filtros: { id: ids, descricao: busca },
        });
        return {
          lista: { entidade, itens: r.items },
          pagination: r.pagination,
        };
      }
      case "tarefa": {
        const r = await listarTarefas({
          ...consulta,
          filtros: { id: ids, titulo: busca },
        });
        return {
          lista: { entidade, itens: r.items },
          pagination: r.pagination,
        };
      }
      case "usuario": {
        const r = await listarUsuarios({
          ...consulta,
          filtros: { id: ids, nome: busca },
        });
        return {
          lista: { entidade, itens: r.items },
          pagination: r.pagination,
        };
      }
    }
  };

  // Abaixo das listas de cada entidade: invalidar a entidade atualiza os nós
  const listasVinculadas = useQueries({
    queries: Object.entries(vinculadas.ids).flatMap(([entidade, ids]) =>
      ids && ids.length > 0 && isEntidadeDoCanvas(entidade)
        ? [
            {
              queryKey: [...queryKeys.listas(entidade), "canvas", ids],
              queryFn: async () =>
                (await listarDoCanvas(entidade, { ids })).lista,
              enabled: vinculadas.enabled,
            },
          ]
        : []
    ),
    combine: juntarListas,
  });

  const buscaQuery = useInfiniteQuery({
    queryKey: [
      ...queryKeys.listas(busca.entidade ?? "tarefa"),
      "canvas-busca",
      busca.termo,
    ],
    queryFn: ({ pageParam }) =>
      listarDoCanvas(
        busca.entidade ?? "tarefa",
        { termo: busca.termo },
        pageParam
      ),
    initialPageParam: 1,
    getNextPageParam: proximaPagina,
    enabled: busca.entidade !== null,
  });

  const invalidarEntidade = (entidade: EntidadeDoCanvas) => {
    queryClient.invalidateQueries({ queryKey: queryKeys.listas(entidade) });
    queryClient.invalidateQueries({ queryKey: queryKeys.detalhes(entidade) });
  };

  // Um save pode ter criado ou alterado etapas e tarefas: tabelas, indicadores
  // e etiquetas das metodologias
  const invalidarDependentesDoSave = () => {
    invalidarEntidade("etapa");
    invalidarEntidade("tarefa");
    queryClient.invalidateQueries({
      queryKey: queryKeys.listas("metodologia"),
    });
    queryClient.invalidateQueries({ queryKey: queryKeys.dashboard() });
  };

  const { enabled: tempoRealAtivo, projetoId, usuarioId } = tempoReal;

  useEffect(() => {
    if (!tempoRealAtivo || projetoId === null || usuarioId === null) return;

    const canal = acompanharCanvas(projetoId, usuarioId, {
      aoMudarParticipantes: setParticipantes,
      aoSalvar: ({ usuarioId }) => {
        setSalvoPorOutro({ usuarioId, em: Date.now() });
        invalidarDependentesDoSave();
      },
      aoAlterarEntidade: ({ entityType }) => {
        if (isEntidadeDoCanvas(entityType)) invalidarEntidade(entityType);
        queryClient.invalidateQueries({ queryKey: queryKeys.dashboard() });
      },
      aoMoverCursor: ({ usuarioId: autor, ponto }) =>
        setCursores((atuais) => {
          const { [autor]: _anterior, ...demais } = atuais;

          return ponto ? { ...demais, [autor]: ponto } : demais;
        }),
      aoMoverNos: ({ posicoes }) => aoMoverNos.current?.(posicoes),
    });
    const atual = {
      canal,
      cursor: criarEnvioEspacado(canal.enviarCursor),
      posicoes: criarEnvioEspacado(canal.enviarPosicoes),
    };
    sessao.current = atual;

    return () => {
      atual.cursor.cancelar();
      atual.posicoes.cancelar();
      atual.canal.parar();
      sessao.current = null;
      setParticipantes([]);
      setCursores({});
    };
    // invalidar* só usam o queryClient, que é estável
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [acompanharCanvas, tempoRealAtivo, projetoId, usuarioId]);

  const enviarCursor = useCallback((ponto: PontoDoCanvasOutputDto | null) => {
    const atual = sessao.current;
    if (!atual) return;

    if (ponto) {
      atual.cursor.agendar(ponto);
      return;
    }

    // Saída do canvas vai na hora, sem deixar um ponto atrasado para trás
    atual.cursor.cancelar();
    atual.canal.enviarCursor(null);
  }, []);

  const enviarPosicoes = useCallback(
    (posicoes: PosicaoDeNoOutputDto[]) =>
      sessao.current?.posicoes.agendar(posicoes),
    []
  );

  const saveCanvasMutation = useMutation({
    mutationFn: (dto: CanvasInputDto) => salvarCanvas(dto),
    onSuccess: (salvo) => {
      queryClient.setQueryData(queryKeys.canvas(), salvo);
      invalidarDependentesDoSave();
      notifications.show({
        title: "Canvas",
        message: "Canvas salvo com sucesso!",
        color: "green",
      });
    },
    onError: (error: Error) =>
      notifications.show({
        title: "Canvas",
        message: toMensagemDeErro(error),
        color: "red",
      }),
  });

  return {
    canvas: {
      data: canvasQuery.data,
      error: canvasQuery.error,
      isError: canvasQuery.isError,
      isPending: canvasQuery.isPending,
      refetch: canvasQuery.refetch,
    },
    vinculadas: { listas: listasVinculadas },
    busca: {
      // Todas as páginas são da mesma entidade
      lista:
        buscaQuery.data &&
        ({
          entidade: buscaQuery.data.pages[0]!.lista.entidade,
          itens: buscaQuery.data.pages.flatMap((p): unknown[] => p.lista.itens),
        } as ListaDeEntidadesDoCanvas | undefined),
      fetchNextPage: buscaQuery.fetchNextPage,
      hasNextPage: buscaQuery.hasNextPage,
      isFetchingNextPage: buscaQuery.isFetchingNextPage,
      isPending: buscaQuery.isPending,
    },
    participantes,
    // Só de quem ainda está no canvas
    cursores: participantes.flatMap((participante) => {
      const ponto = cursores[participante.id];

      return ponto && participante.id !== usuarioId
        ? [{ ...participante, ponto }]
        : [];
    }),
    salvoPorOutro,
    enviarCursor,
    enviarPosicoes,
    saveCanvasMutation,
  };
};
