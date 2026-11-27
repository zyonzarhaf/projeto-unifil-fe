import type {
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
  etapasDescricoes: metodologia.etapasDescricoes,
});

export const obterMetodologia =
  ({ metodologiaRepository }: Dependencias) =>
  async (id: number) => {
    const resposta = await metodologiaRepository.getMetodologiaById(id);

    return { ...resposta, items: resposta.items.map(toMetodologiaOutputDto) };
  };
