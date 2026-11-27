import type {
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

export const obterOrganizacao =
  ({ organizacaoRepository }: Dependencias) =>
  async (id: number) => {
    const resposta = await organizacaoRepository.getOrganizacaoById(id);

    return { ...resposta, items: resposta.items.map(toOrganizacaoOutputDto) };
  };
