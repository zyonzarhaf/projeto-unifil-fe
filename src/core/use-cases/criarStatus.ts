import type {
  StatusInputDto,
  StatusRepository,
} from "@/core/application-services/types";
import type { Status } from "@/core/domain-model/types";

type Dependencias = { statusRepository: StatusRepository };

const toStatus = (dto: StatusInputDto): Omit<Status, "id"> => ({
  descricao: dto.descricao,
});

export const criarStatus =
  ({ statusRepository }: Dependencias) =>
  async (dto: StatusInputDto) => {
    await statusRepository.createStatus(toStatus(dto));
  };
