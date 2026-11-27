import type { CanvasEntityType } from "./types";

// Nome de cada entidade no canvas e o prefixo das permissões dela
export const entidadesDoCanvas: Record<
  CanvasEntityType,
  { rotulo: string; permissao: string }
> = {
  tarefa: { rotulo: "Tarefa", permissao: "tarefas" },
  etapa: { rotulo: "Etapa", permissao: "etapas" },
  status: { rotulo: "Status", permissao: "status" },
  papel: { rotulo: "Papel", permissao: "papeis" },
  metodologia: { rotulo: "Metodologia", permissao: "metodologias" },
  projeto: { rotulo: "Projeto", permissao: "projetos" },
  usuario: { rotulo: "Usuário", permissao: "usuarios" },
};

export const tiposDoCanvas = Object.keys(
  entidadesDoCanvas
) as CanvasEntityType[];

// Entidades que o canvas cria e edita pelo próprio formulário
const comFormulario: Record<CanvasEntityType, boolean> = {
  etapa: true,
  metodologia: true,
  papel: true,
  projeto: true,
  status: true,
  tarefa: true,
  usuario: true,
};

export const temFormulario = (tipo: CanvasEntityType) => comFormulario[tipo];
