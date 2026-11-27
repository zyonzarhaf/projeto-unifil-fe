export type CanvasEdge = {
  id: string;
  source: string;
  target: string;
  [key: string]: unknown;
};

// Entidades que um nó do canvas vincula, cria e atualiza
export type CanvasEntityType =
  | "etapa"
  | "metodologia"
  | "papel"
  | "projeto"
  | "status"
  | "tarefa"
  | "usuario";

export type CanvasNode = {
  id: string;
  entityType: CanvasEntityType | null;
  entityId: number | null;
  // Entidade criada no mesmo save, antes de ter id; o backend troca pelo id
  entityRef: string | null;
  type: string | null;
  position: { x: number; y: number };
  data: Record<string, unknown>;
  style: Record<string, unknown> | null;
  width: number | null;
  height: number | null;
};

export type CanvasState = {
  nodes: CanvasNode[];
  edges: CanvasEdge[];
  viewport: { x: number; y: number; zoom: number };
};

// Posição no plano do canvas (coordenadas do fluxo, não da tela)
export type PontoDoCanvas = { x: number; y: number };

export type PosicaoDeNo = { nodeId: string } & PontoDoCanvas;

// Quem está com o canvas do projeto aberto
export type ParticipanteDoCanvas = {
  id: number;
  nome: string;
  sobrenome: string;
  usuario: string | null;
};

export type Comentario = {
  id: number;
  tarefaId: number;
  usuarioId: number;
  parentId: number | null;
  // Nulo quando o comentário foi excluído
  conteudo: string | null;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
  tarefaTitulo: string | null;
  usuarioNome: string | null;
  usuarioEmail: string | null;
};

export type Dashboard = {
  estatisticas: {
    projetos: number;
    tarefas: number;
    tarefasPendentes: number;
    tarefasEmAndamento: number;
    tarefasConcluidas: number;
    comentarios: number;
    membros: number;
    // Soma das horas das tarefas do projeto; sem horas conta como 0
    horasGastas: number;
  };
  tarefasRecentes: {
    id: number;
    titulo: string;
    status: string;
    projeto: string;
    createdAt: string;
  }[];
};

export type Etapa = {
  id: number;
  descricao: string;
  metodologiaId: number;
  metodologiaDescricao: string | null;
  ordem: number | null;
  duracao: number | null;
};

export type Metodologia = {
  id: number;
  descricao: string;
  etapasCount: number | null;
  // Na ordem das etapas
  etapasDescricoes: string[];
};

export type Organizacao = {
  id: number;
  nome: string;
  slug: string | null;
  email: string | null;
  cpfCnpj: string | null;
  // Papel do usuário autenticado na organização; só vem nas listagens da sessão
  papel?: string;
};

export type Papel = {
  id: number;
  descricao: string;
};

export type Projeto = {
  id: number;
  metodologiaId: number;
  statusId: number;
  titulo: string;
  descricao: string | null;
  dataInicio: string | null;
  dataFim: string | null;
  dataVencimento: string | null;
  tarefasCount: number | null;
  metodologiaDescricao: string | null;
  statusDescricao: string | null;
};

export type Status = {
  id: number;
  descricao: string;
};

export type Tarefa = {
  id: number;
  projetoId: number;
  statusId: number;
  usuarioId: number | null;
  etapaId: number | null;
  titulo: string;
  descricao: string | null;
  dataInicio: string | null;
  dataFim: string | null;
  prioridade: string | null;
  // Em horas, com fração (1.5 = 1h30); nulo quando não informadas
  horasGastas: number | null;
  projetoTitulo: string | null;
  statusDescricao: string | null;
  etapaDescricao: string | null;
  usuarioNome: string | null;
};

export type User = {
  id: number;
  nome: string | null;
  sobrenome: string | null;
  usuario: string | null;
  email: string | null;
};

export type UsuarioAutenticado = {
  id: number;
  nome: string;
  sobrenome: string;
  usuario: string | null;
  email: string;
  papel: string | null;
  permissoes: string[];
  organizacaoId: number | null;
  organizacaoNome: string | null;
  projetoId: number | null;
  projetoTitulo: string | null;
};

export type Usuario = {
  id: number;
  nome: string;
  sobrenome: string;
  usuario: string | null;
  email: string;
  // Ausente quando os vínculos atuais são preservados
  organizacoesPapeis?: OrganizacaoPapel[];
  // Ausente quando a senha atual é preservada; nunca vem nas leituras
  senha?: string;
};

// Papel do usuário em cada organização a que pertence
export type OrganizacaoPapel = {
  organizacaoId: number;
  organizacaoNome: string | null;
  papel: string | null;
};
