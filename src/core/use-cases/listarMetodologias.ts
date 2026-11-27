import type {
  MetodologiaCampoOrdenavel,
  MetodologiaConsulta,
  MetodologiaConsultaInputDto,
  MetodologiaFiltros,
  MetodologiaFiltrosInputDto,
  MetodologiaOutputDto,
  MetodologiaRepository,
  Ordenacao,
  OrdenacaoInputDto,
} from "@/core/application-services/types";
import type { Metodologia } from "@/core/domain-model/types";

type Dependencias = { metodologiaRepository: MetodologiaRepository };

const camposOrdenaveis: Record<MetodologiaCampoOrdenavel, true> = {
  id: true,
  descricao: true,
};

const isCampoOrdenavel = (campo: string): campo is MetodologiaCampoOrdenavel =>
  Object.hasOwn(camposOrdenaveis, campo);

const toOrdenacao = ({
  campo,
  decrescente,
}: OrdenacaoInputDto): Ordenacao<MetodologiaCampoOrdenavel> => {
  if (!isCampoOrdenavel(campo))
    throw new Error(`Não é possível ordenar metodologias por ${campo}`);

  return { campo, decrescente };
};

const semTextoVazio = <T>(valor: T | undefined) =>
  valor === "" ? undefined : valor;

const toMetodologiaFiltros = (
  filtros: MetodologiaFiltrosInputDto
): MetodologiaFiltros => ({
  id: filtros.id,
  descricao: semTextoVazio(filtros.descricao),
});

const toMetodologiaConsulta = (
  dto: MetodologiaConsultaInputDto
): MetodologiaConsulta => ({
  pagina: dto.pagina,
  itensPorPagina: dto.itensPorPagina,
  ordenacao: dto.ordenacao && toOrdenacao(dto.ordenacao),
  filtros: dto.filtros && toMetodologiaFiltros(dto.filtros),
});

const toMetodologiaOutputDto = (
  metodologia: Metodologia
): MetodologiaOutputDto => ({
  id: metodologia.id,
  descricao: metodologia.descricao,
  etapasCount: metodologia.etapasCount,
  etapasDescricoes: metodologia.etapasDescricoes,
});

export const listarMetodologias =
  ({ metodologiaRepository }: Dependencias) =>
  async (dto: MetodologiaConsultaInputDto = {}) => {
    const resposta = await metodologiaRepository.findMetodologias(
      toMetodologiaConsulta(dto)
    );

    return { ...resposta, items: resposta.items.map(toMetodologiaOutputDto) };
  };
