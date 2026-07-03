import type { Tarefa } from "@/domain-model";

import type { TarefaCreationDto } from "./TarefaCreationDto";
import type { TarefaCreationForm } from "./TarefaCreationForm";
import type { TarefaResponseDto } from "./TarefaResponseDto";

const TarefaMapper = {
  toTarefa: (dto: TarefaResponseDto): Tarefa => ({
    id: dto.id,
    projetoId: dto.projeto_id,
    statusId: dto.status_id,
    usuarioId: dto.usuario_id,
    etapaId: dto.etapa_id,
    titulo: dto.titulo,
    descricao: dto.descricao,
    dataInicio: dto.data_inicio,
    dataFim: dto.data_fim,
    prioridade: dto.prioridade,
    projetoTitulo: dto.projeto_titulo,
    statusDescricao: dto.status_descricao,
    etapaDescricao: dto.etapa_descricao,
    usuarioNome: dto.usuario_nome,
  }),

  toTarefaCollection: (dtos: TarefaResponseDto[]): Tarefa[] =>
    dtos.map(TarefaMapper.toTarefa),

  toTarefaCreationDto: (form: TarefaCreationForm): TarefaCreationDto => ({
    projeto_id: form.projetoId,
    status_id: form.statusId,
    usuario_id: form.usuarioId,
    etapa_id: form.etapaId,
    titulo: form.titulo,
    descricao: form.descricao,
    data_inicio: form.dataInicio,
    data_fim: form.dataFim,
  }),
};

export default TarefaMapper;
