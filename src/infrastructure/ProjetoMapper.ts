import type { Projeto } from "@/domain-model";

import type { ProjetoCreationDto } from "./ProjetoCreationDto";
import type { ProjetoCreationForm } from "./ProjetoCreationForm";
import type { ProjetoResponseDto } from "./ProjetoResponseDto";

const ProjetoMapper = {
  toProjeto: (dto: ProjetoResponseDto): Projeto => ({
    id: dto.id,
    metodologiaId: dto.metodologia_id,
    statusId: dto.status_id,
    titulo: dto.titulo,
    descricao: dto.descricao,
    dataInicio: dto.data_inicio,
    dataFim: dto.data_fim,
    dataVencimento: dto.data_vencimento,
    tarefasCount: dto.tarefas_count,
    metodologiaDescricao: dto.metodologia_descricao,
    statusDescricao: dto.status_descricao,
  }),

  toProjetoCollection: (dtos: ProjetoResponseDto[]): Projeto[] =>
    dtos.map(ProjetoMapper.toProjeto),

  toProjetoCreationDto: (form: ProjetoCreationForm): ProjetoCreationDto => ({
    metodologia_id: form.metodologiaId,
    status_id: form.statusId,
    titulo: form.titulo,
    descricao: form.descricao,
    data_inicio: form.dataInicio,
    data_fim: form.dataFim,
    data_vencimento: form.dataVencimento,
  }),
};

export default ProjetoMapper;
