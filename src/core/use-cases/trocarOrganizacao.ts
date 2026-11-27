import type { SessaoRepository } from "@/core/application-services/types";

type Dependencias = { sessaoRepository: SessaoRepository };

export const trocarOrganizacao =
  ({ sessaoRepository }: Dependencias) =>
  async (organizacaoId: number) => {
    await sessaoRepository.updateOrganizacaoById(organizacaoId);
  };
