import type {
  EtapaConsulta,
  EtapaOutputDto,
  EtapaRepository,
} from "@/core/application-services/types";
import type { Etapa } from "@/core/domain-model/types";

type Dependencias = { etapaRepository: EtapaRepository };

const toEtapaOutputDto = (etapa: Etapa): EtapaOutputDto => ({
  id: etapa.id,
  descricao: etapa.descricao,
  metodologiaId: etapa.metodologiaId,
  metodologiaDescricao: etapa.metodologiaDescricao,
  ordem: etapa.ordem,
  duracao: etapa.duracao,
});

export const listarEtapas =
  ({ etapaRepository }: Dependencias) =>
  async (consulta?: EtapaConsulta, options?: { signal?: AbortSignal }) => {
    const resposta = await etapaRepository.findEtapas(consulta, options);

    return { ...resposta, items: resposta.items.map(toEtapaOutputDto) };
  };
