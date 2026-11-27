import type {
  Autenticador,
  CanvasEdgeInputDto,
  CanvasEdgeOutputDto,
  CanvasInputDto,
  CanvasNodeInputDto,
  CanvasNodeOutputDto,
  CanvasOperacao,
  CanvasOperacaoInputDto,
  CanvasOutputDto,
  CanvasRepository,
  EntidadePorTipoDoCanvas,
  EtapaDoCanvas,
  EtapaInputDto,
  ProjetoInputDto,
  TarefaDoCanvas,
  TarefaInputDto,
  UsuarioInputDto,
  VinculosDoUsuario,
} from "@/core/application-services/types";
import type {
  CanvasEdge,
  CanvasEntityType,
  CanvasNode,
  CanvasState,
  UsuarioAutenticado,
} from "@/core/domain-model/types";

type Dependencias = {
  autenticador: Autenticador;
  canvasRepository: CanvasRepository;
};

const tiposDeEntidade: Record<CanvasEntityType, true> = {
  etapa: true,
  metodologia: true,
  papel: true,
  projeto: true,
  status: true,
  tarefa: true,
  usuario: true,
};

const isCanvasEntityType = (tipo: string): tipo is CanvasEntityType =>
  Object.hasOwn(tiposDeEntidade, tipo);

const toCanvasEntityType = (tipo: string | null): CanvasEntityType | null => {
  if (tipo === null) return null;
  if (!isCanvasEntityType(tipo))
    throw new Error(`Não é possível vincular um nó a ${tipo}`);

  return tipo;
};

const toCanvasNode = (dto: CanvasNodeInputDto): CanvasNode => ({
  id: dto.id,
  entityType: toCanvasEntityType(dto.entityType),
  entityId: dto.entityId,
  entityRef: dto.entityRef,
  type: dto.type,
  position: dto.position,
  data: dto.data,
  style: dto.style,
  width: dto.width,
  height: dto.height,
});

const toCanvasEdge = (dto: CanvasEdgeInputDto): CanvasEdge => ({
  id: dto.id,
  source: dto.source,
  target: dto.target,
});

const toCanvasState = (dto: CanvasInputDto): CanvasState => ({
  nodes: dto.nodes.map(toCanvasNode),
  edges: dto.edges.map(toCanvasEdge),
  viewport: dto.viewport,
});

// Mesmas conferências dos casos de uso de criar e atualizar cada entidade
const toEtapaDoCanvas = (dto: EtapaInputDto): EtapaDoCanvas => {
  const { metodologiaId } = dto;

  if (metodologiaId === null) throw new Error("Metodologia é obrigatória");

  return {
    descricao: dto.descricao,
    ordem: dto.ordem,
    duracao: dto.duracao,
    metodologiaId,
  };
};

const toTarefaDoCanvas = (dto: TarefaInputDto): TarefaDoCanvas => {
  const { statusId } = dto;

  if (statusId === null) throw new Error("Status é obrigatório");

  return {
    usuarioId: dto.usuarioId,
    etapaId: dto.etapaId,
    titulo: dto.titulo,
    descricao: dto.descricao ?? null,
    dataInicio: dto.dataInicio,
    dataFim: dto.dataFim,
    statusId,
    prioridade: dto.prioridade,
    horasGastas: dto.horasGastas,
  };
};

const toProjetoDoCanvas = (
  dto: ProjetoInputDto
): EntidadePorTipoDoCanvas["projeto"] => {
  const { metodologiaId, statusId } = dto;

  if (metodologiaId === null) throw new Error("Metodologia é obrigatória");
  if (statusId === null) throw new Error("Status é obrigatório");

  return {
    titulo: dto.titulo,
    descricao: dto.descricao,
    dataInicio: dto.dataInicio,
    dataFim: dto.dataFim,
    dataVencimento: dto.dataVencimento,
    metodologiaId,
    statusId,
  };
};

const toUsuarioDoCanvas = (
  dto: UsuarioInputDto
): EntidadePorTipoDoCanvas["usuario"]["usuario"] => {
  if (dto.senha && dto.senha !== dto.confirmacaoDaSenha)
    throw new Error("As senhas não coincidem");

  return {
    nome: dto.nome,
    sobrenome: dto.sobrenome,
    usuario: dto.usuario,
    email: dto.email,
    // Senha vazia preserva a atual
    ...(dto.senha && { senha: dto.senha }),
  };
};

// O canvas é da organização da sessão: só o papel nela, como no administrador
// de criarUsuario. Sem papel informado, o atual é preservado
const toVinculosDoCanvas = (
  dto: UsuarioInputDto,
  autenticado: UsuarioAutenticado | null
): VinculosDoUsuario => {
  const papel = dto.organizacoesPapeis?.find(
    (op) => op.organizacaoId === autenticado?.organizacaoId
  )?.papel;

  return papel ? { tipo: "papelNaSessao", papel } : { tipo: "preservar" };
};

const toCanvasOperacao = (
  dto: CanvasOperacaoInputDto,
  autenticado: UsuarioAutenticado | null
): CanvasOperacao => {
  switch (dto.entidade) {
    case "etapa":
      return { ...dto, dados: toEtapaDoCanvas(dto.dados) };
    case "tarefa":
      return { ...dto, dados: toTarefaDoCanvas(dto.dados) };
    case "projeto":
      return { ...dto, dados: toProjetoDoCanvas(dto.dados) };
    case "metodologia":
    case "papel":
    case "status":
      return { ...dto, dados: { descricao: dto.dados.descricao } };
    case "usuario":
      // O backend recusa a edição do próprio usuário pelo canvas
      if (dto.acao === "atualizar" && dto.id === autenticado?.id)
        throw new Error("O próprio usuário não é editado pelo canvas");

      return {
        ...dto,
        dados: {
          usuario: toUsuarioDoCanvas(dto.dados),
          vinculos: toVinculosDoCanvas(dto.dados, autenticado),
        },
      };
  }
};

const toCanvasNodeOutputDto = (node: CanvasNode): CanvasNodeOutputDto => ({
  id: node.id,
  entityType: node.entityType,
  entityId: node.entityId,
  type: node.type,
  position: node.position,
  data: node.data,
  style: node.style,
  width: node.width,
  height: node.height,
});

const toCanvasEdgeOutputDto = (edge: CanvasEdge): CanvasEdgeOutputDto => ({
  id: edge.id,
  source: edge.source,
  target: edge.target,
});

const toCanvasOutputDto = (canvas: CanvasState): CanvasOutputDto => ({
  nodes: canvas.nodes.map(toCanvasNodeOutputDto),
  edges: canvas.edges.map(toCanvasEdgeOutputDto),
  viewport: canvas.viewport,
});

// Grava o canvas e as criações e atualizações pendentes de uma vez
export const salvarCanvas =
  ({ autenticador, canvasRepository }: Dependencias) =>
  async (dto: CanvasInputDto) => {
    const autenticado = autenticador.usuarioAutenticado();

    return toCanvasOutputDto(
      await canvasRepository.saveCanvas(
        toCanvasState(dto),
        dto.operacoes.map((operacao) => toCanvasOperacao(operacao, autenticado))
      )
    );
  };
