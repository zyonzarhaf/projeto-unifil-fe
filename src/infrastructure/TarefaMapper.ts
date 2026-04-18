import type { Tarefa } from "@/domain-model";

import ComentarioMapper from "./ComentarioMapper";
import EtapaMapper from "./EtapaMapper";
import ProjetoMapper from "./ProjetoMapper";
import StatusMapper from "./StatusMapper";
import type { TarefaCreationDto } from "./TarefaCreationDto";
import type { TarefaCreationForm } from "./TarefaCreationForm";
import type { TarefaResponseDto } from "./TarefaResponseDto";

const TarefaMapper = {
  toTarefa: (dto: TarefaResponseDto): Tarefa => ({
    id: dto.id,
    projetoId: dto.projeto_id,
    statusId: dto.status_id,
    userId: dto.user_id,
    titulo: dto.titulo,
    descricao: dto.descricao,
    dataInicio: dto.data_inicio,
    dataFim: dto.data_fim,
    dataVencimento: dto.data_vencimento,
    etapaId: dto.etapa_id,
    ...(dto.projeto && { projeto: ProjetoMapper.toProjeto(dto.projeto) }),
    ...(dto.status && { status: StatusMapper.toStatus(dto.status) }),
    ...(dto.etapa && { etapa: EtapaMapper.toEtapa(dto.etapa) }),
    ...(dto.user && { user: { id: dto.user.id, nome: dto.user.nome, sobrenome: dto.user.sobrenome, usuario: dto.user.usuario, email: dto.user.email } }),
    ...(dto.comentarios && { comentarios: ComentarioMapper.toComentarioCollection(dto.comentarios) }),
  }),
  toTarefaCollection: (dtos: TarefaResponseDto[]): Tarefa[] =>
    dtos.map(TarefaMapper.toTarefa),

  toTarefaCreationDto: (form: TarefaCreationForm): TarefaCreationDto => ({
    projeto_id: form.projetoId,
    status_id: form.statusId,
    user_id: form.usuarioId,
    etapa_id: form.etapaId,
    titulo: form.titulo,
    descricao: form.descricao,
    data_inicio: form.dataInicio,
    data_fim: form.dataFim,
    data_vencimento: form.dataVencimento,
  }),
};

export default TarefaMapper;
