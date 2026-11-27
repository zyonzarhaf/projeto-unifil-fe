import type {
  Ordenacao,
  OrdenacaoInputDto,
  StatusCampoOrdenavel,
  StatusConsulta,
  StatusConsultaInputDto,
  StatusFiltros,
  StatusFiltrosInputDto,
  StatusOutputDto,
  StatusRepository,
} from "@/core/application-services/types";
import type { Status } from "@/core/domain-model/types";

type Dependencias = { statusRepository: StatusRepository };

const camposOrdenaveis: Record<StatusCampoOrdenavel, true> = {
  id: true,
  descricao: true,
};

const isCampoOrdenavel = (campo: string): campo is StatusCampoOrdenavel =>
  Object.hasOwn(camposOrdenaveis, campo);

const toOrdenacao = ({
  campo,
  decrescente,
}: OrdenacaoInputDto): Ordenacao<StatusCampoOrdenavel> => {
  if (!isCampoOrdenavel(campo))
    throw new Error(`Não é possível ordenar status por ${campo}`);

  return { campo, decrescente };
};

const semTextoVazio = <T>(valor: T | undefined) =>
  valor === "" ? undefined : valor;

const toStatusFiltros = (filtros: StatusFiltrosInputDto): StatusFiltros => ({
  id: filtros.id,
  descricao: semTextoVazio(filtros.descricao),
});

const toStatusConsulta = (dto: StatusConsultaInputDto): StatusConsulta => ({
  pagina: dto.pagina,
  itensPorPagina: dto.itensPorPagina,
  ordenacao: dto.ordenacao && toOrdenacao(dto.ordenacao),
  filtros: dto.filtros && toStatusFiltros(dto.filtros),
});

const toStatusOutputDto = (status: Status): StatusOutputDto => ({
  id: status.id,
  descricao: status.descricao,
});

export const listarStatus =
  ({ statusRepository }: Dependencias) =>
  async (dto: StatusConsultaInputDto = {}) => {
    const resposta = await statusRepository.findStatus(toStatusConsulta(dto));

    return { ...resposta, items: resposta.items.map(toStatusOutputDto) };
  };
