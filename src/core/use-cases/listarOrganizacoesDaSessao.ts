import type {
  OrganizacaoOutputDto,
  SessaoRepository,
} from "@/core/application-services/types";
import type { Organizacao } from "@/core/domain-model/types";

type Dependencias = { sessaoRepository: SessaoRepository };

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

// Organizações a que o usuário autenticado pertence, com o papel em cada uma
export const listarOrganizacoesDaSessao =
  ({ sessaoRepository }: Dependencias) =>
  async () => {
    const resposta = await sessaoRepository.findOrganizacoes();

    return { ...resposta, items: resposta.items.map(toOrganizacaoOutputDto) };
  };
