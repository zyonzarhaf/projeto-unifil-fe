import type {
  Ordenacao,
  OrdenacaoInputDto,
  PapelCampoOrdenavel,
  PapelConsulta,
  PapelConsultaInputDto,
  PapelFiltros,
  PapelFiltrosInputDto,
  PapelOutputDto,
  PapelRepository,
} from "@/core/application-services/types";
import type { Papel } from "@/core/domain-model/types";

type Dependencias = { papelRepository: PapelRepository };

const camposOrdenaveis: Record<PapelCampoOrdenavel, true> = {
  id: true,
  descricao: true,
};

const isCampoOrdenavel = (campo: string): campo is PapelCampoOrdenavel =>
  Object.hasOwn(camposOrdenaveis, campo);

const toOrdenacao = ({
  campo,
  decrescente,
}: OrdenacaoInputDto): Ordenacao<PapelCampoOrdenavel> => {
  if (!isCampoOrdenavel(campo))
    throw new Error(`Não é possível ordenar papéis por ${campo}`);

  return { campo, decrescente };
};

const semTextoVazio = <T>(valor: T | undefined) =>
  valor === "" ? undefined : valor;

const toPapelFiltros = (filtros: PapelFiltrosInputDto): PapelFiltros => ({
  id: filtros.id,
  descricao: semTextoVazio(filtros.descricao),
});

const toPapelConsulta = (dto: PapelConsultaInputDto): PapelConsulta => ({
  pagina: dto.pagina,
  itensPorPagina: dto.itensPorPagina,
  ordenacao: dto.ordenacao && toOrdenacao(dto.ordenacao),
  filtros: dto.filtros && toPapelFiltros(dto.filtros),
});

const toPapelOutputDto = (papel: Papel): PapelOutputDto => ({
  id: papel.id,
  descricao: papel.descricao,
});

export const listarPapeis =
  ({ papelRepository }: Dependencias) =>
  async (dto: PapelConsultaInputDto = {}) => {
    const resposta = await papelRepository.findPapeis(toPapelConsulta(dto));

    return { ...resposta, items: resposta.items.map(toPapelOutputDto) };
  };
