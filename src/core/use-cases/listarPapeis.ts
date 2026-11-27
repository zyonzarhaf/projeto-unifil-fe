import type {
  PapelConsulta,
  PapelOutputDto,
  PapelRepository,
} from "@/core/application-services/types";
import type { Papel } from "@/core/domain-model/types";

type Dependencias = { papelRepository: PapelRepository };

const toPapelOutputDto = (papel: Papel): PapelOutputDto => ({
  id: papel.id,
  descricao: papel.descricao,
});

export const listarPapeis =
  ({ papelRepository }: Dependencias) =>
  async (consulta?: PapelConsulta, options?: { signal?: AbortSignal }) => {
    const resposta = await papelRepository.findPapeis(consulta, options);

    return { ...resposta, items: resposta.items.map(toPapelOutputDto) };
  };
