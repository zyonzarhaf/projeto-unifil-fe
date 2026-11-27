import type { ProjetoOutputDto } from "@/core/application-services/types";
import { toLocalDateString } from "@/ui/utils/formatters";

type Props = {
  projetos: ProjetoOutputDto[];
};

const colunas = [
  { id: "titulo", titulo: "Título", ordenavel: true, filtro: "texto" },
  {
    id: "descricao",
    titulo: "Descrição",
    ordenavel: false,
    exibicao: "truncada",
  },
  { id: "status", titulo: "Status", ordenavel: true, filtro: "texto" },
  {
    id: "metodologia",
    titulo: "Metodologia",
    ordenavel: true,
    filtro: "texto",
  },
  { id: "tarefas", titulo: "Tarefas", ordenavel: false },
  // A API não ordena por data_vencimento
  { id: "dataVencimento", titulo: "Vencimento", ordenavel: false },
] as const;

export const ProjetoTablePresenter = ({ projetos }: Props) => ({
  colunas,
  linhas: projetos.map((projeto) => ({
    id: projeto.id,
    titulo: projeto.titulo,
    descricao: projeto.descricao ?? "—",
    status: projeto.statusDescricao ?? "",
    metodologia: projeto.metodologiaDescricao ?? "",
    tarefas: projeto.tarefasCount != null ? String(projeto.tarefasCount) : "",
    dataVencimento: toLocalDateString(projeto.dataVencimento ?? "") ?? "—",
  })),
});

export type ProjetoTableViewModel = ReturnType<typeof ProjetoTablePresenter>;
