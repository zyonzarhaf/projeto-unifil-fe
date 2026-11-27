import type {
  Ordenacao,
  OrdenacaoInputDto,
  ProjetoCampoOrdenavel,
  ProjetoConsulta,
  ProjetoConsultaInputDto,
  ProjetoFiltros,
  ProjetoFiltrosInputDto,
  ProjetoOutputDto,
  ProjetoRepository,
} from "@/core/application-services/types";
import type { Projeto } from "@/core/domain-model/types";

type Dependencias = { projetoRepository: ProjetoRepository };

const camposOrdenaveis: Record<ProjetoCampoOrdenavel, true> = {
  id: true,
  titulo: true,
  dataInicio: true,
  dataFim: true,
  metodologia: true,
  status: true,
};

const isCampoOrdenavel = (campo: string): campo is ProjetoCampoOrdenavel =>
  Object.hasOwn(camposOrdenaveis, campo);

const toOrdenacao = ({
  campo,
  decrescente,
}: OrdenacaoInputDto): Ordenacao<ProjetoCampoOrdenavel> => {
  if (!isCampoOrdenavel(campo))
    throw new Error(`Não é possível ordenar projetos por ${campo}`);

  return { campo, decrescente };
};

const semTextoVazio = <T>(valor: T | undefined) =>
  valor === "" ? undefined : valor;

const toProjetoFiltros = (filtros: ProjetoFiltrosInputDto): ProjetoFiltros => ({
  id: filtros.id,
  titulo: semTextoVazio(filtros.titulo),
  metodologia: semTextoVazio(filtros.metodologia),
  status: semTextoVazio(filtros.status),
  dataInicio: semTextoVazio(filtros.dataInicio),
  dataFim: semTextoVazio(filtros.dataFim),
  dataVencimento: semTextoVazio(filtros.dataVencimento),
});

const toProjetoConsulta = (dto: ProjetoConsultaInputDto): ProjetoConsulta => ({
  pagina: dto.pagina,
  itensPorPagina: dto.itensPorPagina,
  ordenacao: dto.ordenacao && toOrdenacao(dto.ordenacao),
  filtros: dto.filtros && toProjetoFiltros(dto.filtros),
});

const toProjetoOutputDto = (projeto: Projeto): ProjetoOutputDto => ({
  id: projeto.id,
  metodologiaId: projeto.metodologiaId,
  statusId: projeto.statusId,
  titulo: projeto.titulo,
  descricao: projeto.descricao,
  dataInicio: projeto.dataInicio,
  dataFim: projeto.dataFim,
  dataVencimento: projeto.dataVencimento,
  tarefasCount: projeto.tarefasCount,
  metodologiaDescricao: projeto.metodologiaDescricao,
  statusDescricao: projeto.statusDescricao,
});

export const listarProjetos =
  ({ projetoRepository }: Dependencias) =>
  async (dto: ProjetoConsultaInputDto = {}) => {
    const resposta = await projetoRepository.findProjetos(
      toProjetoConsulta(dto)
    );

    return { ...resposta, items: resposta.items.map(toProjetoOutputDto) };
  };
