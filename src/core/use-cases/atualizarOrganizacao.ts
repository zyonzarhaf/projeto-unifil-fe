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

export const atualizarOrganizacao =
  ({ organizacaoRepository }: Dependencias) =>
  async (id: number, dto: OrganizacaoInputDto) => {
    await organizacaoRepository.updateOrganizacaoById(id, toOrganizacao(dto));
  };
