import type {
  EtapaCampoOrdenavel,
  EtapaConsulta,
  EtapaConsultaInputDto,
  EtapaFiltros,
  EtapaFiltrosInputDto,
  EtapaOutputDto,
  EtapaRepository,
  Ordenacao,
  OrdenacaoInputDto,
} from "@/core/application-services/types";
import type { Etapa } from "@/core/domain-model/types";

type Dependencias = { etapaRepository: EtapaRepository };

const camposOrdenaveis: Record<EtapaCampoOrdenavel, true> = {
  id: true,
  descricao: true,
  ordem: true,
  duracao: true,
  metodologiaId: true,
  metodologia: true,
};

const isCampoOrdenavel = (campo: string): campo is EtapaCampoOrdenavel =>
  Object.hasOwn(camposOrdenaveis, campo);

const toOrdenacao = ({
  campo,
  decrescente,
}: OrdenacaoInputDto): Ordenacao<EtapaCampoOrdenavel> => {
  if (!isCampoOrdenavel(campo))
    throw new Error(`Não é possível ordenar etapas por ${campo}`);

  return { campo, decrescente };
};

const semTextoVazio = <T>(valor: T | undefined) =>
  valor === "" ? undefined : valor;

const toEtapaFiltros = (filtros: EtapaFiltrosInputDto): EtapaFiltros => ({
  id: filtros.id,
  descricao: semTextoVazio(filtros.descricao),
  metodologiaId: filtros.metodologiaId,
  ordem: filtros.ordem,
  duracao: filtros.duracao,
  metodologia: semTextoVazio(filtros.metodologia),
});

const toEtapaConsulta = (dto: EtapaConsultaInputDto): EtapaConsulta => ({
  pagina: dto.pagina,
  itensPorPagina: dto.itensPorPagina,
  ordenacao: dto.ordenacao && toOrdenacao(dto.ordenacao),
  filtros: dto.filtros && toEtapaFiltros(dto.filtros),
});

const toEtapaOutputDto = (etapa: Etapa): EtapaOutputDto => ({
  id: etapa.id,
  descricao: etapa.descricao,
  metodologiaId: etapa.metodologiaId,
  metodologiaDescricao: etapa.metodologiaDescricao,
  ordem: etapa.ordem,
  duracao: etapa.duracao,
});

export const listarEtapas =
  ({ etapaRepository }: Dependencias) =>
  async (dto: EtapaConsultaInputDto = {}) => {
    const resposta = await etapaRepository.findEtapas(toEtapaConsulta(dto));

    return { ...resposta, items: resposta.items.map(toEtapaOutputDto) };
  };
