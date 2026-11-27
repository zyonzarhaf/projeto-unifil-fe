import type {
  ComentarioCampoOrdenavel,
  ComentarioConsulta,
  ComentarioConsultaInputDto,
  ComentarioFiltros,
  ComentarioFiltrosInputDto,
  ComentarioOutputDto,
  ComentarioRepository,
  Ordenacao,
  OrdenacaoInputDto,
} from "@/core/application-services/types";
import type { Comentario } from "@/core/domain-model/types";

type Dependencias = { comentarioRepository: ComentarioRepository };

const camposOrdenaveis: Record<ComentarioCampoOrdenavel, true> = {
  id: true,
  createdAt: true,
};

const isCampoOrdenavel = (campo: string): campo is ComentarioCampoOrdenavel =>
  Object.hasOwn(camposOrdenaveis, campo);

const toOrdenacao = ({
  campo,
  decrescente,
}: OrdenacaoInputDto): Ordenacao<ComentarioCampoOrdenavel> => {
  if (!isCampoOrdenavel(campo))
    throw new Error(`Não é possível ordenar comentários por ${campo}`);

  return { campo, decrescente };
};

const toComentarioFiltros = (
  filtros: ComentarioFiltrosInputDto
): ComentarioFiltros => ({
  id: filtros.id,
  tarefaId: filtros.tarefaId,
});

const toComentarioConsulta = (
  dto: ComentarioConsultaInputDto
): ComentarioConsulta => ({
  pagina: dto.pagina,
  itensPorPagina: dto.itensPorPagina,
  ordenacao: dto.ordenacao && toOrdenacao(dto.ordenacao),
  filtros: dto.filtros && toComentarioFiltros(dto.filtros),
});

const toComentarioOutputDto = (
  comentario: Comentario
): ComentarioOutputDto => ({
  id: comentario.id,
  tarefaId: comentario.tarefaId,
  usuarioId: comentario.usuarioId,
  parentId: comentario.parentId,
  conteudo: comentario.conteudo,
  deletedAt: comentario.deletedAt,
  createdAt: comentario.createdAt,
  updatedAt: comentario.updatedAt,
  tarefaTitulo: comentario.tarefaTitulo,
  usuarioNome: comentario.usuarioNome,
  usuarioEmail: comentario.usuarioEmail,
});

export const listarComentarios =
  ({ comentarioRepository }: Dependencias) =>
  async (dto: ComentarioConsultaInputDto = {}) => {
    const resposta = await comentarioRepository.findComentarios(
      toComentarioConsulta(dto)
    );

    return { ...resposta, items: resposta.items.map(toComentarioOutputDto) };
  };
