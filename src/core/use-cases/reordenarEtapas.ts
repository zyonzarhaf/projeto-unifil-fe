import type {
  EtapaOrdemInputDto,
  EtapaRepository,
} from "@/core/application-services/types";

type Dependencias = { etapaRepository: EtapaRepository };

// A API grava a etapa inteira, então cada uma é lida antes de receber a ordem
const reordenarEtapa = async (
  etapaRepository: EtapaRepository,
  { id, ordem }: EtapaOrdemInputDto
) => {
  const {
    items: [etapa],
  } = await etapaRepository.getEtapaById(id);

  if (!etapa) throw new Error("Etapa não encontrada");

  await etapaRepository.updateEtapaById(id, {
    descricao: etapa.descricao,
    metodologiaId: etapa.metodologiaId,
    metodologiaDescricao: etapa.metodologiaDescricao,
    ordem,
    duracao: etapa.duracao,
  });
};

export const reordenarEtapas =
  ({ etapaRepository }: Dependencias) =>
  async (dtos: EtapaOrdemInputDto[]) => {
    await Promise.all(dtos.map((dto) => reordenarEtapa(etapaRepository, dto)));
  };
