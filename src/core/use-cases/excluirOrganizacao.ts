import type { OrganizacaoRepository } from "@/core/application-services/types";

type Dependencias = { organizacaoRepository: OrganizacaoRepository };

export const excluirOrganizacao =
  ({ organizacaoRepository }: Dependencias) =>
  async (id: number) => {
    await organizacaoRepository.deleteOrganizacaoById(id);
  };
