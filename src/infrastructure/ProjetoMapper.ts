import type { Projeto } from "@/domain-model";

import MetodologiaMapper from "./MetodologiaMapper";
import type { ProjetoCreationDto } from "./ProjetoCreationDto";
import type { ProjetoCreationForm } from "./ProjetoCreationForm";
import type { ProjetoResponseDto } from "./ProjetoResponseDto";
import StatusMapper from "./StatusMapper";
import TarefaMapper from "./TarefaMapper";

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
    tarefasCount: dto.tarefas_count ?? null,
    metodologia: dto.metodologia ? MetodologiaMapper.toMetodologia(dto.metodologia) : null,
    status: dto.status ? StatusMapper.toStatus(dto.status) : null,
    tarefas: dto.tarefas ? TarefaMapper.toTarefaCollection(dto.tarefas) : null,
    usuarios: dto.usuarios
      ? dto.usuarios.map(u => ({ id: u.id, nome: u.nome, sobrenome: u.sobrenome, email: u.email }))
      : null,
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
