import type {
  Ordenacao,
  OrdenacaoInputDto,
  OrganizacaoCampoOrdenavel,
  OrganizacaoConsulta,
  OrganizacaoConsultaInputDto,
  OrganizacaoFiltros,
  OrganizacaoFiltrosInputDto,
  OrganizacaoOutputDto,
  OrganizacaoRepository,
} from "@/core/application-services/types";
import type { Organizacao } from "@/core/domain-model/types";

type Dependencias = { organizacaoRepository: OrganizacaoRepository };

const camposOrdenaveis: Record<OrganizacaoCampoOrdenavel, true> = {
  id: true,
  nome: true,
  slug: true,
  email: true,
};

const isCampoOrdenavel = (campo: string): campo is OrganizacaoCampoOrdenavel =>
  Object.hasOwn(camposOrdenaveis, campo);

const toOrdenacao = ({
  campo,
  decrescente,
}: OrdenacaoInputDto): Ordenacao<OrganizacaoCampoOrdenavel> => {
  if (!isCampoOrdenavel(campo))
    throw new Error(`Não é possível ordenar organizações por ${campo}`);

  return { campo, decrescente };
};

const semTextoVazio = <T>(valor: T | undefined) =>
  valor === "" ? undefined : valor;

const toOrganizacaoFiltros = (
  filtros: OrganizacaoFiltrosInputDto
): OrganizacaoFiltros => ({
  id: filtros.id,
  nome: semTextoVazio(filtros.nome),
  slug: semTextoVazio(filtros.slug),
  email: semTextoVazio(filtros.email),
  cpfCnpj: semTextoVazio(filtros.cpfCnpj),
});

const toOrganizacaoConsulta = (
  dto: OrganizacaoConsultaInputDto
): OrganizacaoConsulta => ({
  pagina: dto.pagina,
  itensPorPagina: dto.itensPorPagina,
  ordenacao: dto.ordenacao && toOrdenacao(dto.ordenacao),
  filtros: dto.filtros && toOrganizacaoFiltros(dto.filtros),
});

const toOrganizacaoOutputDto = (
  organizacao: Organizacao
): OrganizacaoOutputDto => ({
  id: organizacao.id,
  nome: organizacao.nome,
  slug: organizacao.slug,
  email: organizacao.email,
  cpfCnpj: organizacao.cpfCnpj,
  ...(organizacao.papel !== undefined && { papel: organizacao.papel }),
});

export const listarOrganizacoes =
  ({ organizacaoRepository }: Dependencias) =>
  async (dto: OrganizacaoConsultaInputDto = {}) => {
    const resposta = await organizacaoRepository.findOrganizacoes(
      toOrganizacaoConsulta(dto)
    );

    return { ...resposta, items: resposta.items.map(toOrganizacaoOutputDto) };
  };
