import type {
  OrganizacaoInputDto,
  OrganizacaoRepository,
} from "@/core/application-services/types";
import type { Organizacao } from "@/core/domain-model/types";

type Dependencias = { organizacaoRepository: OrganizacaoRepository };

const toOrganizacao = (
  dto: OrganizacaoInputDto
): Omit<Organizacao, "id" | "papel"> => ({
  nome: dto.nome,
  slug: dto.slug,
  email: dto.email,
  cpfCnpj: dto.cpfCnpj,
});

export const criarOrganizacao =
  ({ organizacaoRepository }: Dependencias) =>
  async (dto: OrganizacaoInputDto) => {
    await organizacaoRepository.createOrganizacao(toOrganizacao(dto));
  };
