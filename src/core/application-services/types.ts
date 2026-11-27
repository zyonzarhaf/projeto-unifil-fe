import type {
  CanvasEntityType,
  CanvasState,
  Comentario,
  Dashboard,
  Etapa,
  Metodologia,
  Organizacao,
  OrganizacaoPapel,
  Papel,
  ParticipanteDoCanvas,
  PontoDoCanvas,
  PosicaoDeNo,
  Projeto,
  Status,
  Tarefa,
  Usuario,
  UsuarioAutenticado,
} from "@/core/domain-model/types";

export type Pagination = {
  page: number;
  lastPage: number;
  total: number;
  perPage: number;
};

export type CanonicalResponse<T> = {
  items: T[];
  pagination?: Pagination;
};

export type Ordenacao<TCampo extends string> = {
  campo: TCampo;
  decrescente: boolean;
};

export type Consulta<TFiltros, TCampoOrdenavel extends string> = {
  pagina?: number | undefined;
  itensPorPagina?: number | undefined;
  ordenacao?: Ordenacao<TCampoOrdenavel> | undefined;
  filtros?: TFiltros | undefined;
};

// O caso de uso confere o campo antes de montar a Ordenacao
export type OrdenacaoInputDto = {
  campo: string;
  decrescente: boolean;
};

// Texto vazio vindo dos inputs significa "sem filtro"
export type ConsultaInputDto<TFiltros> = {
  pagina?: number | undefined;
  itensPorPagina?: number | undefined;
  ordenacao?: OrdenacaoInputDto | undefined;
  filtros?: TFiltros | undefined;
};

// Data "Y-m-d" ou intervalo [inicio, fim]
export type Periodo = string | [string, string];

export type ComentarioFiltrosInputDto = {
  id?: number | number[] | undefined;
  tarefaId?: number | undefined;
};

export type ComentarioConsultaInputDto =
  ConsultaInputDto<ComentarioFiltrosInputDto>;

export type CanvasEdgeInputDto = {
  id: string;
  source: string;
  target: string;
};

// O caso de uso confere o tipo da entidade vinculada. entityRef aponta para a
// operação que cria a entidade no mesmo save
export type CanvasNodeInputDto = {
  id: string;
  entityType: string | null;
  entityId: number | null;
  entityRef: string | null;
  type: string | null;
  position: { x: number; y: number };
  data: Record<string, unknown>;
  style: Record<string, unknown> | null;
  width: number | null;
  height: number | null;
};

// Criação (ref) ou atualização (id) de cada entidade, com os dados dela
type OperacoesDoCanvas<TDados extends Record<CanvasEntityType, unknown>> = {
  [E in CanvasEntityType]:
    | { entidade: E; acao: "criar"; ref: string; dados: TDados[E] }
    | { entidade: E; acao: "atualizar"; id: number; dados: TDados[E] };
}[CanvasEntityType];

export type InputDtoPorEntidadeDoCanvas = {
  etapa: EtapaInputDto;
  metodologia: MetodologiaInputDto;
  papel: PapelInputDto;
  projeto: ProjetoInputDto;
  status: StatusInputDto;
  tarefa: TarefaInputDto;
  usuario: UsuarioInputDto;
};

// Criação ou atualização gravada junto com o canvas; ref identifica a criação
// para os nós que a vinculam
export type CanvasOperacaoInputDto =
  OperacoesDoCanvas<InputDtoPorEntidadeDoCanvas>;

export type CanvasInputDto = {
  nodes: CanvasNodeInputDto[];
  edges: CanvasEdgeInputDto[];
  viewport: { x: number; y: number; zoom: number };
  operacoes: CanvasOperacaoInputDto[];
};

export type ComentarioInputDto = {
  tarefaId: number;
  conteudo: string;
  parentId?: number | undefined;
};

export type EsqueciASenhaInputDto = {
  email: string;
};

export type EtapaFiltrosInputDto = {
  id?: number | number[] | undefined;
  descricao?: string | undefined;
  metodologiaId?: number | undefined;
  ordem?: number | undefined;
  duracao?: number | undefined;
  metodologia?: string | undefined;
};

export type EtapaConsultaInputDto = ConsultaInputDto<EtapaFiltrosInputDto>;

export type EtapaInputDto = {
  descricao: string;
  metodologiaId: number | null;
  duracao: number | null;
  ordem: number | null;
};

export type EtapaOrdemInputDto = {
  id: number;
  ordem: number;
};

export type LoginInputDto = {
  email: string;
  senha: string;
};

export type MetodologiaFiltrosInputDto = {
  id?: number | number[] | undefined;
  descricao?: string | undefined;
};

export type MetodologiaConsultaInputDto =
  ConsultaInputDto<MetodologiaFiltrosInputDto>;

export type MetodologiaInputDto = {
  descricao: string;
};

export type OrganizacaoFiltrosInputDto = {
  id?: number | number[] | undefined;
  nome?: string | undefined;
  slug?: string | undefined;
  email?: string | undefined;
  cpfCnpj?: string | undefined;
};

export type OrganizacaoConsultaInputDto =
  ConsultaInputDto<OrganizacaoFiltrosInputDto>;

export type OrganizacaoInputDto = {
  nome: string;
  slug: string | null;
  email: string | null;
  cpfCnpj: string | null;
};

export type PapelFiltrosInputDto = {
  id?: number | number[] | undefined;
  descricao?: string | undefined;
};

export type PapelConsultaInputDto = ConsultaInputDto<PapelFiltrosInputDto>;

export type PapelInputDto = {
  descricao: string;
};

export type ProjetoFiltrosInputDto = {
  id?: number | number[] | undefined;
  titulo?: string | undefined;
  metodologia?: string | undefined;
  status?: string | undefined;
  dataInicio?: Periodo | undefined;
  dataFim?: Periodo | undefined;
  dataVencimento?: Periodo | undefined;
};

export type ProjetoConsultaInputDto = ConsultaInputDto<ProjetoFiltrosInputDto>;

export type ProjetoInputDto = {
  metodologiaId: number | null;
  statusId: number | null;
  titulo: string;
  descricao: string | null;
  dataInicio: string | null;
  dataFim: string | null;
  dataVencimento: string | null;
};

export type RedefinicaoDeSenhaInputDto = {
  confirmacaoDaSenha: string;
  email: string;
  senha: string;
  token: string;
};

export type StatusFiltrosInputDto = {
  id?: number | number[] | undefined;
  descricao?: string | undefined;
};

export type StatusConsultaInputDto = ConsultaInputDto<StatusFiltrosInputDto>;

export type StatusInputDto = {
  descricao: string;
};

export type TarefaFiltrosInputDto = {
  id?: number | number[] | undefined;
  titulo?: string | undefined;
  statusId?: number | undefined;
  usuarioId?: number | undefined;
  etapaId?: number | undefined;
  dataInicio?: Periodo | undefined;
  dataFim?: Periodo | undefined;
  etapa?: string | undefined;
  status?: string | undefined;
};

export type TarefaConsultaInputDto = ConsultaInputDto<TarefaFiltrosInputDto>;

export type TarefaInputDto = {
  statusId: number | null;
  usuarioId: number | null;
  etapaId: number | null;
  titulo: string;
  descricao?: string | null | undefined;
  dataInicio: string | null;
  dataFim: string | null;
  prioridade: string | null;
  // Em horas, com fração (1.5 = 1h30); nulo quando não informadas
  horasGastas: number | null;
};

export type UsuarioFiltrosInputDto = {
  id?: number | number[] | undefined;
  nome?: string | undefined;
  sobrenome?: string | undefined;
  email?: string | undefined;
};

export type UsuarioConsultaInputDto = ConsultaInputDto<UsuarioFiltrosInputDto>;

export type UsuarioInputDto = {
  confirmacaoDaSenha: string;
  email: string;
  nome: string;
  senha: string;
  sobrenome: string;
  usuario: string;
  organizacoesPapeis?: OrganizacaoPapelInputDto[] | undefined;
};

export type OrganizacaoPapelInputDto = {
  organizacaoId: number;
  papel?: string | undefined;
};

export type CanvasEdgeOutputDto = {
  id: string;
  source: string;
  target: string;
};

export type CanvasNodeOutputDto = {
  id: string;
  entityType: CanvasEntityType | null;
  entityId: number | null;
  type: string | null;
  position: { x: number; y: number };
  data: Record<string, unknown>;
  style: Record<string, unknown> | null;
  width: number | null;
  height: number | null;
};

export type CanvasOutputDto = {
  nodes: CanvasNodeOutputDto[];
  edges: CanvasEdgeOutputDto[];
  viewport: { x: number; y: number; zoom: number };
};

export type ParticipanteDoCanvasOutputDto = {
  id: number;
  nome: string;
};

// Avisos do canvas do projeto; nenhum volta para quem causou a mudança
export type OuvintesDoCanvasOutputDto = {
  aoMudarParticipantes: (
    participantes: ParticipanteDoCanvasOutputDto[]
  ) => void;
  // Alguém salvou o canvas
  aoSalvar: (evento: { usuarioId: number }) => void;
  // Um CRUD fora do canvas alterou uma entidade vinculada a algum nó
  aoAlterarEntidade: (evento: { entityType: string; entityId: number }) => void;
  // Edição ao vivo: cursor (nulo quando sai do canvas) e nós sendo arrastados
  aoMoverCursor: (evento: {
    usuarioId: number;
    ponto: PontoDoCanvasOutputDto | null;
  }) => void;
  aoMoverNos: (evento: {
    usuarioId: number;
    posicoes: PosicaoDeNoOutputDto[];
  }) => void;
};

export type PontoDoCanvasOutputDto = { x: number; y: number };

export type PosicaoDeNoOutputDto = { nodeId: string; x: number; y: number };

// Canvas acompanhado: o que o participante manda direto aos outros, sem a API
export type SessaoDoCanvasOutputDto = {
  parar: () => void;
  enviarCursor: (ponto: PontoDoCanvasOutputDto | null) => void;
  enviarPosicoes: (posicoes: PosicaoDeNoOutputDto[]) => void;
};

export type ComentarioOutputDto = {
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

export type DashboardOutputDto = {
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

export type EtapaOutputDto = {
  id: number;
  descricao: string;
  metodologiaId: number;
  metodologiaDescricao: string | null;
  ordem: number | null;
  duracao: number | null;
};

export type MetodologiaOutputDto = {
  id: number;
  descricao: string;
  etapasCount: number | null;
  // Na ordem das etapas
  etapasDescricoes: string[];
};

export type OrganizacaoOutputDto = {
  id: number;
  nome: string;
  slug: string | null;
  email: string | null;
  cpfCnpj: string | null;
  papel?: string;
};

export type PapelOutputDto = {
  id: number;
  descricao: string;
};

export type ProjetoOutputDto = {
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

export type StatusOutputDto = {
  id: number;
  descricao: string;
};

export type TarefaOutputDto = {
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

export type UsuarioOutputDto = {
  id: number;
  nome: string;
  sobrenome: string;
  usuario: string | null;
  email: string;
  organizacoesPapeis: OrganizacaoPapelOutputDto[];
};

export type OrganizacaoPapelOutputDto = {
  organizacaoId: number;
  organizacaoNome: string | null;
  papel: string | null;
};

export type UsuarioAutenticadoOutputDto = {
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

export type Credenciais = {
  email: string;
  senha: string;
};

// A confirmação da senha é conferida no caso de uso
export type RedefinicaoDeSenha = {
  email: string;
  senha: string;
  token: string;
};

export type Autenticador = {
  esqueciASenha: (email: string) => Promise<void>;
  usuarioAutenticado: () => UsuarioAutenticado | null;
  entrar: (credenciais: Credenciais) => Promise<UsuarioAutenticado | null>;
  sair: () => Promise<UsuarioAutenticado | null>;
  redefinirSenha: (redefinicao: RedefinicaoDeSenha) => Promise<void>;
};

export type DashboardRepository = {
  getDashboard: () => Promise<Dashboard>;
};

export type EtapaDoCanvas = Omit<Etapa, "id" | "metodologiaDescricao">;

export type TarefaDoCanvas = Omit<
  Tarefa,
  | "id"
  | "projetoId"
  | "projetoTitulo"
  | "statusDescricao"
  | "etapaDescricao"
  | "usuarioNome"
>;

// Mesmos dados que os repositórios de cada entidade gravam
export type EntidadePorTipoDoCanvas = {
  etapa: EtapaDoCanvas;
  metodologia: Omit<Metodologia, "id" | "etapasCount" | "etapasDescricoes">;
  papel: Omit<Papel, "id">;
  projeto: Omit<
    Projeto,
    "id" | "tarefasCount" | "metodologiaDescricao" | "statusDescricao"
  >;
  status: Omit<Status, "id">;
  tarefa: TarefaDoCanvas;
  usuario: {
    usuario: Omit<Usuario, "id" | "organizacoesPapeis">;
    vinculos: VinculosDoUsuario;
  };
};

export type CanvasOperacao = OperacoesDoCanvas<EntidadePorTipoDoCanvas>;

// Canvas do projeto da sessão
export type CanvasRepository = {
  getCanvas: () => Promise<CanvasState>;
  // Operações e canvas são gravados juntos, tudo ou nada. Devolve o canvas
  // gravado, com os entityRef trocados pelos ids criados
  saveCanvas: (
    state: CanvasState,
    operacoes: CanvasOperacao[]
  ) => Promise<CanvasState>;
};

export type OuvintesDoCanvas = {
  aoMudarParticipantes: (participantes: ParticipanteDoCanvas[]) => void;
  aoSalvar: (evento: { usuarioId: number }) => void;
  aoAlterarEntidade: (evento: { entityType: string; entityId: number }) => void;
  aoMoverCursor: (evento: {
    usuarioId: number;
    ponto: PontoDoCanvas | null;
  }) => void;
  aoMoverNos: (evento: { usuarioId: number; posicoes: PosicaoDeNo[] }) => void;
};

// Os avisos de cursor e de arrasto vão de navegador para navegador e somem com
// a página: o canvas só muda no banco pelo save
export type SessaoDoCanvas = {
  parar: () => void;
  enviarCursor: (ponto: PontoDoCanvas | null) => void;
  enviarPosicoes: (posicoes: PosicaoDeNo[]) => void;
};

// Presença, avisos e edição ao vivo do canvas de um projeto. usuarioId
// identifica quem envia os avisos de cursor e de arrasto
export type CanvasTempoReal = {
  acompanhar: (
    projetoId: number,
    usuarioId: number,
    ouvintes: OuvintesDoCanvas
  ) => SessaoDoCanvas;
};

export type ComentarioFiltros = {
  id?: number | number[] | undefined;
  tarefaId?: number | undefined;
};

export type ComentarioCampoOrdenavel = "id" | "createdAt";

export type ComentarioConsulta = Consulta<
  ComentarioFiltros,
  ComentarioCampoOrdenavel
>;

export type ComentarioRepository = {
  findComentarios: (
    consulta?: ComentarioConsulta
  ) => Promise<CanonicalResponse<Comentario>>;
  getComentarioById: (id: number) => Promise<CanonicalResponse<Comentario>>;
  // Autor e datas vêm do token e do backend
  createComentario: (
    entidade: Omit<
      Comentario,
      | "id"
      | "usuarioId"
      | "deletedAt"
      | "createdAt"
      | "updatedAt"
      | "tarefaTitulo"
      | "usuarioNome"
      | "usuarioEmail"
    > & {
      conteudo: string;
    }
  ) => Promise<CanonicalResponse<Comentario>>;
  updateComentarioById: (
    id: number,
    entidade: Omit<
      Comentario,
      | "id"
      | "usuarioId"
      | "deletedAt"
      | "createdAt"
      | "updatedAt"
      | "tarefaTitulo"
      | "usuarioNome"
      | "usuarioEmail"
    > & {
      conteudo: string;
    }
  ) => Promise<CanonicalResponse<Comentario>>;
  deleteComentarioById: (id: number) => Promise<void>;
};

export type EtapaFiltros = {
  id?: number | number[] | undefined;
  descricao?: string | undefined;
  metodologiaId?: number | undefined;
  ordem?: number | undefined;
  duracao?: number | undefined;
  metodologia?: string | undefined;
};

export type EtapaCampoOrdenavel =
  "id" | "descricao" | "ordem" | "duracao" | "metodologiaId" | "metodologia";

export type EtapaConsulta = Consulta<EtapaFiltros, EtapaCampoOrdenavel>;

export type EtapaRepository = {
  findEtapas: (consulta?: EtapaConsulta) => Promise<CanonicalResponse<Etapa>>;
  getEtapaById: (id: number) => Promise<CanonicalResponse<Etapa>>;
  createEtapa: (
    entidade: Omit<Etapa, "id" | "metodologiaDescricao">
  ) => Promise<CanonicalResponse<Etapa>>;
  updateEtapaById: (
    id: number,
    entidade: Omit<Etapa, "id" | "metodologiaDescricao">
  ) => Promise<CanonicalResponse<Etapa>>;
  deleteEtapaById: (id: number) => Promise<void>;
};

export type MetodologiaFiltros = {
  id?: number | number[] | undefined;
  descricao?: string | undefined;
};

export type MetodologiaCampoOrdenavel = "id" | "descricao";

export type MetodologiaConsulta = Consulta<
  MetodologiaFiltros,
  MetodologiaCampoOrdenavel
>;

export type MetodologiaRepository = {
  findMetodologias: (
    consulta?: MetodologiaConsulta
  ) => Promise<CanonicalResponse<Metodologia>>;
  getMetodologiaById: (id: number) => Promise<CanonicalResponse<Metodologia>>;
  createMetodologia: (
    entidade: Omit<Metodologia, "id" | "etapasCount" | "etapasDescricoes">
  ) => Promise<CanonicalResponse<Metodologia>>;
  updateMetodologiaById: (
    id: number,
    entidade: Omit<Metodologia, "id" | "etapasCount" | "etapasDescricoes">
  ) => Promise<CanonicalResponse<Metodologia>>;
  deleteMetodologiaById: (id: number) => Promise<void>;
};

export type OrganizacaoFiltros = {
  id?: number | number[] | undefined;
  nome?: string | undefined;
  slug?: string | undefined;
  email?: string | undefined;
  cpfCnpj?: string | undefined;
};

export type OrganizacaoCampoOrdenavel = "id" | "nome" | "slug" | "email";

export type OrganizacaoConsulta = Consulta<
  OrganizacaoFiltros,
  OrganizacaoCampoOrdenavel
>;

export type OrganizacaoRepository = {
  findOrganizacoes: (
    consulta?: OrganizacaoConsulta
  ) => Promise<CanonicalResponse<Organizacao>>;
  getOrganizacaoById: (id: number) => Promise<CanonicalResponse<Organizacao>>;
  createOrganizacao: (
    entidade: Omit<Organizacao, "id" | "papel">
  ) => Promise<CanonicalResponse<Organizacao>>;
  updateOrganizacaoById: (
    id: number,
    entidade: Omit<Organizacao, "id" | "papel">
  ) => Promise<CanonicalResponse<Organizacao>>;
  deleteOrganizacaoById: (id: number) => Promise<void>;
};

export type PapelFiltros = {
  id?: number | number[] | undefined;
  descricao?: string | undefined;
};

export type PapelCampoOrdenavel = "id" | "descricao";

export type PapelConsulta = Consulta<PapelFiltros, PapelCampoOrdenavel>;

export type PapelRepository = {
  findPapeis: (consulta?: PapelConsulta) => Promise<CanonicalResponse<Papel>>;
  getPapelById: (id: number) => Promise<CanonicalResponse<Papel>>;
  createPapel: (
    entidade: Omit<Papel, "id">
  ) => Promise<CanonicalResponse<Papel>>;
  updatePapelById: (
    id: number,
    entidade: Omit<Papel, "id">
  ) => Promise<CanonicalResponse<Papel>>;
  deletePapelById: (id: number) => Promise<void>;
};

export type ProjetoFiltros = {
  id?: number | number[] | undefined;
  titulo?: string | undefined;
  metodologia?: string | undefined;
  status?: string | undefined;
  dataInicio?: Periodo | undefined;
  dataFim?: Periodo | undefined;
  dataVencimento?: Periodo | undefined;
};

export type ProjetoCampoOrdenavel =
  "id" | "titulo" | "dataInicio" | "dataFim" | "metodologia" | "status";

export type ProjetoConsulta = Consulta<ProjetoFiltros, ProjetoCampoOrdenavel>;

export type ProjetoRepository = {
  findProjetos: (
    consulta?: ProjetoConsulta
  ) => Promise<CanonicalResponse<Projeto>>;
  getProjetoById: (id: number) => Promise<CanonicalResponse<Projeto>>;
  createProjeto: (
    entidade: Omit<
      Projeto,
      "id" | "tarefasCount" | "metodologiaDescricao" | "statusDescricao"
    >
  ) => Promise<CanonicalResponse<Projeto>>;
  updateProjetoById: (
    id: number,
    entidade: Omit<
      Projeto,
      "id" | "tarefasCount" | "metodologiaDescricao" | "statusDescricao"
    >
  ) => Promise<CanonicalResponse<Projeto>>;
  deleteProjetoById: (id: number) => Promise<void>;
};

// Organização e projeto da sessão; trocar um deles reemite o token, que a UI
// relê pelo AuthProvider
export type SessaoRepository = {
  findOrganizacoes: () => Promise<CanonicalResponse<Organizacao>>;
  findProjetos: () => Promise<CanonicalResponse<Projeto>>;
  updateOrganizacaoById: (id: number) => Promise<void>;
  updateProjetoById: (id: number) => Promise<void>;
};

export type StatusFiltros = {
  id?: number | number[] | undefined;
  descricao?: string | undefined;
};

export type StatusCampoOrdenavel = "id" | "descricao";

export type StatusConsulta = Consulta<StatusFiltros, StatusCampoOrdenavel>;

export type StatusRepository = {
  findStatus: (consulta?: StatusConsulta) => Promise<CanonicalResponse<Status>>;
  getStatusById: (id: number) => Promise<CanonicalResponse<Status>>;
  createStatus: (
    entidade: Omit<Status, "id">
  ) => Promise<CanonicalResponse<Status>>;
  updateStatusById: (
    id: number,
    entidade: Omit<Status, "id">
  ) => Promise<CanonicalResponse<Status>>;
  deleteStatusById: (id: number) => Promise<void>;
};

export type TarefaFiltros = {
  id?: number | number[] | undefined;
  titulo?: string | undefined;
  statusId?: number | undefined;
  usuarioId?: number | undefined;
  etapaId?: number | undefined;
  dataInicio?: Periodo | undefined;
  dataFim?: Periodo | undefined;
  etapa?: string | undefined;
  status?: string | undefined;
};

export type TarefaCampoOrdenavel =
  | "id"
  | "titulo"
  | "dataInicio"
  | "dataFim"
  | "prioridade"
  | "horasGastas"
  | "etapa"
  | "status";

export type TarefaConsulta = Consulta<TarefaFiltros, TarefaCampoOrdenavel>;

export type TarefaRepository = {
  findTarefas: (
    consulta?: TarefaConsulta
  ) => Promise<CanonicalResponse<Tarefa>>;
  getTarefaById: (id: number) => Promise<CanonicalResponse<Tarefa>>;
  // projetoId vem da sessão no backend
  createTarefa: (
    entidade: Omit<
      Tarefa,
      | "id"
      | "projetoId"
      | "projetoTitulo"
      | "statusDescricao"
      | "etapaDescricao"
      | "usuarioNome"
    >
  ) => Promise<CanonicalResponse<Tarefa>>;
  updateTarefaById: (
    id: number,
    entidade: Omit<
      Tarefa,
      | "id"
      | "projetoId"
      | "projetoTitulo"
      | "statusDescricao"
      | "etapaDescricao"
      | "usuarioNome"
    >
  ) => Promise<CanonicalResponse<Tarefa>>;
  deleteTarefaById: (id: number) => Promise<void>;
};

export type UsuarioFiltros = {
  id?: number | number[] | undefined;
  nome?: string | undefined;
  sobrenome?: string | undefined;
  email?: string | undefined;
};

export type UsuarioCampoOrdenavel = "id" | "nome" | "sobrenome" | "email";

export type UsuarioConsulta = Consulta<UsuarioFiltros, UsuarioCampoOrdenavel>;

// Como a gravação trata as organizações do usuário: mantém as atuais, define o
// papel na organização da sessão ou substitui a lista inteira
export type VinculosDoUsuario =
  | { tipo: "preservar" }
  | { tipo: "papelNaSessao"; papel: string }
  | {
      tipo: "substituir";
      organizacoesPapeis: Omit<OrganizacaoPapel, "organizacaoNome">[];
    };

export type UsuarioRepository = {
  createUsuario: (
    entidade: Omit<Usuario, "id" | "organizacoesPapeis">,
    vinculos: VinculosDoUsuario
  ) => Promise<CanonicalResponse<Usuario>>;
  deleteUsuarioById: (id: number) => Promise<void>;
  findUsuarios: (
    consulta?: UsuarioConsulta
  ) => Promise<CanonicalResponse<Usuario>>;
  getUsuarioById: (id: number) => Promise<CanonicalResponse<Usuario>>;
  updateUsuarioById: (
    id: number,
    entidade: Omit<Usuario, "id" | "organizacoesPapeis">,
    vinculos: VinculosDoUsuario
  ) => Promise<CanonicalResponse<Usuario>>;
};
