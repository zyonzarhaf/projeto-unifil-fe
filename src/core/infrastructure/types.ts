export type CanvasNodeDto = {
  id: string;
  entity_type: string | null;
  entity_id: number | null;
  // Só no envio: o backend troca pelo id da entidade criada
  entity_ref?: string;
  type: string | null;
  position: { x: number; y: number };
  data: Record<string, unknown>;
  style?: Record<string, unknown>;
  width?: number;
  height?: number;
  [key: string]: unknown;
};

export type CanvasEdgeDto = {
  id: string;
  source: string;
  target: string;
  [key: string]: unknown;
};

export type CanvasStateDto = {
  nodes: CanvasNodeDto[];
  edges: CanvasEdgeDto[];
  viewport: { x: number; y: number; zoom: number };
};

// dados: o corpo do POST/PUT da entidade (o backend usa os mesmos requests)
type CreationDataModelPorEntidadeDoCanvas = {
  etapa: EtapaCreationDataModel;
  metodologia: MetodologiaCreationDataModel;
  papel: PapelCreationDataModel;
  projeto: ProjetoCreationDataModel;
  status: StatusCreationDataModel;
  tarefa: TarefaCreationDataModel;
  usuario: UsuarioCreationDataModel;
};

export type CanvasOperacaoDataModel = {
  [E in keyof CreationDataModelPorEntidadeDoCanvas]: {
    entidade: E;
    acao: "criar" | "atualizar";
    ref?: string;
    id?: number;
    dados: CreationDataModelPorEntidadeDoCanvas[E];
  };
}[keyof CreationDataModelPorEntidadeDoCanvas];

export type CanvasUpdateDataModel = {
  canvas_state: CanvasStateDto;
  operacoes: CanvasOperacaoDataModel[];
};

export type CanvasResponseDataModel = {
  projeto_id: number;
  canvas_state: CanvasStateDto | null;
};

// Membro do canal de presença do canvas
export type ParticipanteDoCanvasDataModel = {
  id: number;
  nome: string;
  sobrenome: string;
  usuario: string | null;
};

export type CanvasAtualizadoDataModel = {
  usuario_id: number;
};

export type EntidadeDoCanvasAlteradaDataModel = {
  entity_type: string;
  entity_id: number;
};

// Eventos de cliente (whisper) entre os participantes do canvas
export type CursorDoCanvasDataModel = {
  usuario_id: number;
  // Nulo quando o cursor sai do canvas
  ponto: { x: number; y: number } | null;
};

export type PosicoesDosNosDataModel = {
  usuario_id: number;
  posicoes: { id: string; x: number; y: number }[];
};

export type EsqueciASenhaDataModel = {
  email: string;
};

export type LoginDataModel = {
  email: string;
  password: string;
};

export type RedefinicaoDeSenhaDataModel = {
  email: string;
  password: string;
  password_confirmation: string;
  token: string;
};

// Comentário raiz informa a tarefa; resposta informa só o pai, e o backend
// herda a tarefa dele
export type ComentarioCreationDataModel =
  | { tarefa_id: number; conteudo: string }
  | { parent_id: number; conteudo: string };

export type ComentarioUpdateDataModel = {
  conteudo: string;
};

export type EtapaCreationDataModel = {
  descricao: string;
  metodologia_id: number | null;
  duracao: number | null;
  ordem: number | null;
};

export type MetodologiaCreationDataModel = {
  descricao: string;
};

export type OrganizacaoCreationDataModel = {
  nome: string;
  slug: string | null;
  email: string | null;
  cpf_cnpj: string | null;
};

export type PapelCreationDataModel = {
  descricao: string;
};

export type ProjetoCreationDataModel = {
  metodologia_id: number | null;
  status_id: number | null;
  titulo: string;
  descricao: string | null;
  data_inicio: string | null;
  data_fim: string | null;
  data_vencimento: string | null;
};

export type StatusCreationDataModel = {
  descricao: string;
};

export type TarefaCreationDataModel = {
  status_id: number | null;
  usuario_id: number | null;
  etapa_id: number | null;
  titulo: string;
  descricao?: string | null | undefined;
  data_inicio: string | null;
  data_fim: string | null;
  prioridade: string | null;
  // Horas com fração; ausente ou nulo: não informadas
  horas_gastas: number | null;
};

export type UsuarioCreationDataModel = {
  email: string;
  nome: string;
  password?: string | undefined;
  password_confirmation?: string | undefined;
  sobrenome: string;
  usuario: string | null;
  // Administrador: papel na organização da sessão
  papel?: string | undefined;
  // Super-administrador: substitui todos os vínculos do usuário
  organizacoes_papeis?: OrganizacaoPapelCreationDataModel[] | undefined;
};

export type OrganizacaoPapelCreationDataModel = {
  organizacao_id: number;
  papel?: string | undefined;
};

export type ComentarioResponseDataModel = {
  id: number;
  tarefa_id: number;
  usuario_id: number;
  parent_id: number | null;
  // Nulo quando o comentário foi excluído
  conteudo: string | null;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  tarefa_titulo: string | null;
  usuario_nome: string | null;
  usuario_email: string | null;
};

export type DashboardResponseDataModel = {
  stats: {
    projetos: number;
    tarefas: number;
    tarefas_pendentes: number;
    tarefas_em_andamento: number;
    tarefas_concluidas: number;
    comentarios: number;
    membros: number;
    // Horas com fração (até 2 casas); a API nunca manda nulo
    horas_gastas: number;
  };
  recent_tarefas: {
    id: number;
    titulo: string;
    status: string;
    projeto: string;
    created_at: string;
  }[];
};

export type EtapaResponseDataModel = {
  id: number;
  metodologia_id: number;
  descricao: string;
  ordem: number | null;
  duracao: number | null;
  metodologia_descricao: string | null;
};

export type MetodologiaResponseDataModel = {
  id: number;
  descricao: string;
  etapas_count: number | null;
  etapas_descricoes?: string[];
};

export type OrganizacaoResponseDataModel = {
  id: number;
  nome: string;
  slug: string | null;
  email: string | null;
  cpf_cnpj: string | null;
  papel?: string;
};

export type PapelResponseDataModel = {
  id: number;
  descricao: string;
};

export type ProjetoResponseDataModel = {
  id: number;
  metodologia_id: number;
  status_id: number;
  titulo: string;
  descricao: string | null;
  data_inicio: string | null;
  data_fim: string | null;
  data_vencimento: string | null;
  tarefas_count: number | null;
  metodologia_descricao: string | null;
  status_descricao: string | null;
};

// `projetos` só vem com organização na sessão
export type SessaoResponseDataModel = {
  organizacoes: OrganizacaoResponseDataModel[];
  projetos?: ProjetoResponseDataModel[];
};

export type StatusResponseDataModel = {
  id: number;
  descricao: string;
};

export type TarefaResponseDataModel = {
  id: number;
  projeto_id: number;
  status_id: number;
  usuario_id: number | null;
  etapa_id: number | null;
  titulo: string;
  descricao: string | null;
  data_inicio: string | null;
  data_fim: string | null;
  prioridade: string | null;
  horas_gastas?: number | null;
  projeto_titulo: string | null;
  status_descricao: string | null;
  etapa_descricao: string | null;
  usuario_nome: string | null;
};

export type UsuarioResponseDataModel = {
  id: number;
  nome: string;
  sobrenome: string;
  usuario: string | null;
  email: string;
  organizacoes_papeis: OrganizacaoPapelResponseDataModel[];
};

export type OrganizacaoPapelResponseDataModel = {
  organizacao_id: number;
  organizacao_nome: string;
  papel: string | null;
};
