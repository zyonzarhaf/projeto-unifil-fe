import type {
  EtapaOutputDto,
  MetodologiaOutputDto,
  PapelOutputDto,
  ProjetoOutputDto,
  StatusOutputDto,
  TarefaOutputDto,
  UsuarioOutputDto,
} from "@/core/application-services/types";

// Uma listagem de cada entidade que os nós vinculam
export type ListaDeEntidadesDoCanvas =
  | { entidade: "etapa"; itens: EtapaOutputDto[] }
  | { entidade: "metodologia"; itens: MetodologiaOutputDto[] }
  | { entidade: "papel"; itens: PapelOutputDto[] }
  | { entidade: "projeto"; itens: ProjetoOutputDto[] }
  | { entidade: "status"; itens: StatusOutputDto[] }
  | { entidade: "tarefa"; itens: TarefaOutputDto[] }
  | { entidade: "usuario"; itens: UsuarioOutputDto[] };

type Props = {
  listas: ListaDeEntidadesDoCanvas[];
};

type Exibicao =
  | { descricao: string; ordem: number | null; duracao: number | null }
  | {
      titulo: string;
      statusDescricao: string | null;
      statusCor: null;
      userName: string | null;
      prioridade: string | null;
    }
  | { titulo: string; detalhe: string | null };

type Item = { id: number; rotulo: string; exibicao: Exibicao };

const nomeDoUsuario = (usuario: UsuarioOutputDto) =>
  [usuario.nome, usuario.sobrenome].filter(Boolean).join(" ") ||
  usuario.email ||
  `Usuário #${usuario.id}`;

// O que cada entidade mostra no nó e no seletor de associação
const toItens = (lista: ListaDeEntidadesDoCanvas): Item[] => {
  switch (lista.entidade) {
    case "etapa":
      return lista.itens.map((etapa) => ({
        id: etapa.id,
        rotulo: etapa.descricao,
        exibicao: {
          descricao: etapa.descricao,
          ordem: etapa.ordem,
          duracao: etapa.duracao,
        },
      }));
    case "tarefa":
      return lista.itens.map((tarefa) => ({
        id: tarefa.id,
        rotulo: tarefa.titulo,
        exibicao: {
          titulo: tarefa.titulo,
          statusDescricao: tarefa.statusDescricao,
          statusCor: null,
          userName: tarefa.usuarioNome,
          prioridade: tarefa.prioridade,
        },
      }));
    case "projeto":
      return lista.itens.map((projeto) => ({
        id: projeto.id,
        rotulo: projeto.titulo,
        exibicao: { titulo: projeto.titulo, detalhe: projeto.statusDescricao },
      }));
    case "usuario":
      return lista.itens.map((usuario) => ({
        id: usuario.id,
        rotulo: nomeDoUsuario(usuario),
        exibicao: { titulo: nomeDoUsuario(usuario), detalhe: usuario.email },
      }));
    case "metodologia":
    case "papel":
    case "status":
      return lista.itens.map((item) => ({
        id: item.id,
        rotulo: item.descricao,
        exibicao: { titulo: item.descricao, detalhe: null },
      }));
  }
};

// Dados das entidades vinculadas, pela chave "tipo#id", e as opções do
// seletor de associação
export const CanvasEntidadesPresenter = ({ listas }: Props) => {
  const porLista = listas.map((lista) => ({
    entidade: lista.entidade,
    itens: toItens(lista),
  }));

  return {
    entidades: new Map(
      porLista.flatMap(({ entidade, itens }) =>
        itens.map((item) => [`${entidade}#${item.id}`, item.exibicao] as const)
      )
    ),
    opcoes: porLista.flatMap(({ itens }) =>
      itens.map((item) => ({ value: String(item.id), label: item.rotulo }))
    ),
  };
};

export type CanvasEntidadesViewModel = ReturnType<
  typeof CanvasEntidadesPresenter
>;
