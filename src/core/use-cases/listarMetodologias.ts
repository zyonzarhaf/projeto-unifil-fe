import type {
  MetodologiaConsulta,
  MetodologiaOutputDto,
  MetodologiaRepository,
} from "@/core/application-services/types";
import type { Metodologia } from "@/core/domain-model/types";

type Dependencias = { metodologiaRepository: MetodologiaRepository };

const toMetodologiaOutputDto = (
  metodologia: Metodologia
): MetodologiaOutputDto => ({
  id: metodologia.id,
  descricao: metodologia.descricao,
  etapasCount: metodologia.etapasCount,
});

export const listarMetodologias =
  ({ metodologiaRepository }: Dependencias) =>
  async (
    consulta?: MetodologiaConsulta,
    options?: { signal?: AbortSignal }
  ) => {
    const resposta = await metodologiaRepository.findMetodologias(
      consulta,
      options
    );

    return { ...resposta, items: resposta.items.map(toMetodologiaOutputDto) };
  };
