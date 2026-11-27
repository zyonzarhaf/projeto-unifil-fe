import type {
  StatusOutputDto,
  StatusRepository,
} from "@/core/application-services/types";
import type { Status } from "@/core/domain-model/types";

type Dependencias = { statusRepository: StatusRepository };

const toStatusOutputDto = (status: Status): StatusOutputDto => ({
  id: status.id,
  descricao: status.descricao,
});

export const obterStatus =
  ({ statusRepository }: Dependencias) =>
  async (id: number) => {
    const resposta = await statusRepository.getStatusById(id);

    return { ...resposta, items: resposta.items.map(toStatusOutputDto) };
  };
