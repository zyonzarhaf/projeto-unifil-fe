import type {
  PapelOutputDto,
  PapelRepository,
} from "@/core/application-services/types";
import type { Papel } from "@/core/domain-model/types";

type Dependencias = { papelRepository: PapelRepository };

const toPapelOutputDto = (papel: Papel): PapelOutputDto => ({
  id: papel.id,
  descricao: papel.descricao,
});

export const obterPapel =
  ({ papelRepository }: Dependencias) =>
  async (id: number) => {
    const resposta = await papelRepository.getPapelById(id);

    return { ...resposta, items: resposta.items.map(toPapelOutputDto) };
  };
