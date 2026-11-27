import type {
  StatusConsulta,
  StatusOutputDto,
  StatusRepository,
} from "@/core/application-services/types";
import type { Status } from "@/core/domain-model/types";

type Dependencias = { statusRepository: StatusRepository };

const toStatusOutputDto = (status: Status): StatusOutputDto => ({
  id: status.id,
  descricao: status.descricao,
});

export const listarStatus =
  ({ statusRepository }: Dependencias) =>
  async (consulta?: StatusConsulta, options?: { signal?: AbortSignal }) => {
    const resposta = await statusRepository.findStatus(consulta, options);

    return { ...resposta, items: resposta.items.map(toStatusOutputDto) };
  };
