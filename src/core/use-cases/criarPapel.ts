import type {
  PapelInputDto,
  PapelRepository,
} from "@/core/application-services/types";
import type { Papel } from "@/core/domain-model/types";

type Dependencias = { papelRepository: PapelRepository };

const toPapel = (dto: PapelInputDto): Omit<Papel, "id"> => ({
  descricao: dto.descricao,
});

export const criarPapel =
  ({ papelRepository }: Dependencias) =>
  async (dto: PapelInputDto) => {
    await papelRepository.createPapel(toPapel(dto));
  };
