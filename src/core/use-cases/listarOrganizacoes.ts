import type {
  OrganizacaoConsulta,
  OrganizacaoOutputDto,
  OrganizacaoRepository,
} from "@/core/application-services/types";
import type { Organizacao } from "@/core/domain-model/types";

type Dependencias = { organizacaoRepository: OrganizacaoRepository };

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
  async (
    consulta?: OrganizacaoConsulta,
    options?: { signal?: AbortSignal }
  ) => {
    const resposta = await organizacaoRepository.findOrganizacoes(
      consulta,
      options
    );

    return { ...resposta, items: resposta.items.map(toOrganizacaoOutputDto) };
  };
