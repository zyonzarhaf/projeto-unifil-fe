import type {
  CanvasState,
  Comentario,
  Dashboard,
  Etapa,
  Metodologia,
  Organizacao,
  Papel,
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
  pagina?: number;
  itensPorPagina?: number;
  ordenacao?: Ordenacao<TCampoOrdenavel> | undefined;
  filtros?: TFiltros;
};

// Data "Y-m-d" ou intervalo [inicio, fim]
export type Periodo = string | [string, string];

export type ComentarioInputDto = {
  tarefaId: number;
  conteudo: string;
  parentId?: number | undefined;
};

export type EsqueciASenhaInputDto = {
  email: string;
};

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

export type MetodologiaInputDto = {
  descricao: string;
};

export type OrganizacaoInputDto = {
  nome: string;
  slug: string | null;
  email: string | null;
  cpfCnpj: string | null;
};

export type PapelInputDto = {
  descricao: string;
};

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

export type StatusInputDto = {
  descricao: string;
};

export type TarefaInputDto = {
  statusId: number | null;
  usuarioId: number | null;
  etapaId: number | null;
  titulo: string;
  descricao?: string | null | undefined;
  dataInicio: string | null;
  dataFim: string | null;
};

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

export type Autenticador = {
  esqueciASenha: (form: EsqueciASenhaInputDto) => Promise<void>;
  usuarioAutenticado: () => UsuarioAutenticado | null;
  entrar: (form: LoginInputDto) => Promise<UsuarioAutenticado | null>;
  sair: () => Promise<UsuarioAutenticado | null>;
  redefinirSenha: (form: RedefinicaoDeSenhaInputDto) => Promise<void>;
};

export type DashboardRepository = {
  getDashboard: () => Promise<Dashboard>;
};

export type CanvasRepository = {
  getCanvas: (metodologiaId: number) => Promise<CanvasState>;
  saveCanvas: (metodologiaId: number, state: CanvasState) => Promise<void>;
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
    consulta?: ComentarioConsulta,
    options?: { signal?: AbortSignal }
  ) => Promise<CanonicalResponse<Comentario>>;
  getComentarioById: (id: number) => Promise<CanonicalResponse<Comentario>>;
  // Autor e datas vêm do token e do backend
  createComentario: (
    entidade: Omit<
      Comentario,
      "id" | "usuarioId" | "deletedAt" | "createdAt" | "updatedAt"
    > & {
      conteudo: string;
    }
  ) => Promise<CanonicalResponse<Comentario>>;
  updateComentarioById: (
    id: number,
    entidade: Omit<
      Comentario,
      "id" | "usuarioId" | "deletedAt" | "createdAt" | "updatedAt"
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
  findEtapas: (
    consulta?: EtapaConsulta,
    options?: { signal?: AbortSignal }
  ) => Promise<CanonicalResponse<Etapa>>;
  getEtapaById: (id: number) => Promise<CanonicalResponse<Etapa>>;
  createEtapa: (
    entidade: Omit<Etapa, "id">
  ) => Promise<CanonicalResponse<Etapa>>;
  updateEtapaById: (
    id: number,
    entidade: Omit<Etapa, "id">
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
    consulta?: MetodologiaConsulta,
    options?: { signal?: AbortSignal }
  ) => Promise<CanonicalResponse<Metodologia>>;
  getMetodologiaById: (id: number) => Promise<CanonicalResponse<Metodologia>>;
  createMetodologia: (
    entidade: Omit<Metodologia, "id">
  ) => Promise<CanonicalResponse<Metodologia>>;
  updateMetodologiaById: (
    id: number,
    entidade: Omit<Metodologia, "id">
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
    consulta?: OrganizacaoConsulta,
    options?: { signal?: AbortSignal }
  ) => Promise<CanonicalResponse<Organizacao>>;
  getOrganizacaoById: (id: number) => Promise<CanonicalResponse<Organizacao>>;
  createOrganizacao: (
    entidade: Omit<Organizacao, "id">
  ) => Promise<CanonicalResponse<Organizacao>>;
  updateOrganizacaoById: (
    id: number,
    entidade: Omit<Organizacao, "id">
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
  findPapeis: (
    consulta?: PapelConsulta,
    options?: { signal?: AbortSignal }
  ) => Promise<CanonicalResponse<Papel>>;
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
    consulta?: ProjetoConsulta,
    options?: { signal?: AbortSignal }
  ) => Promise<CanonicalResponse<Projeto>>;
  getProjetoById: (id: number) => Promise<CanonicalResponse<Projeto>>;
  createProjeto: (
    entidade: Omit<Projeto, "id">
  ) => Promise<CanonicalResponse<Projeto>>;
  updateProjetoById: (
    id: number,
    entidade: Omit<Projeto, "id">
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
  findStatus: (
    consulta?: StatusConsulta,
    options?: { signal?: AbortSignal }
  ) => Promise<CanonicalResponse<Status>>;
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
  | "etapa"
  | "status";

export type TarefaConsulta = Consulta<TarefaFiltros, TarefaCampoOrdenavel>;

export type TarefaRepository = {
  findTarefas: (
    consulta?: TarefaConsulta,
    options?: { signal?: AbortSignal }
  ) => Promise<CanonicalResponse<Tarefa>>;
  getTarefaById: (id: number) => Promise<CanonicalResponse<Tarefa>>;
  // projetoId vem da sessão no backend
  createTarefa: (
    entidade: Omit<Tarefa, "id" | "projetoId">
  ) => Promise<CanonicalResponse<Tarefa>>;
  updateTarefaById: (
    id: number,
    entidade: Omit<Tarefa, "id" | "projetoId">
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

export type UsuarioRepository = {
  createUsuario: (
    entidade: Omit<Usuario, "id">
  ) => Promise<CanonicalResponse<Usuario>>;
  deleteUsuarioById: (id: number) => Promise<void>;
  findUsuarios: (
    consulta?: UsuarioConsulta,
    options?: { signal?: AbortSignal }
  ) => Promise<CanonicalResponse<Usuario>>;
  getUsuarioById: (id: number) => Promise<CanonicalResponse<Usuario>>;
  updateUsuarioById: (
    id: number,
    entidade: Omit<Usuario, "id">
  ) => Promise<CanonicalResponse<Usuario>>;
};
