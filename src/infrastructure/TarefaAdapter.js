import * as ProjetoAdapter from './ProjetoAdapter';
import * as StatusAdapter from './StatusAdapter';
import * as UserAdapter from './UserAdapter';

/**
 * @param {Object} dto
 * @returns {import('../domain-model/Tarefa').Tarefa}
 */
export const toDomain = (dto) => ({
  id: dto.id,
  projetoId: dto.projeto_id,
  statusId: dto.status_id,
  userId: dto.user_id,
  nome: dto.nome,
  descricao: dto.descricao,
  dataInicio: dto.data_inicio,
  dataFim: dto.data_fim,
  dataVencimento: dto.data_vencimento,
  createdAt: dto.created_at,
  updatedAt: dto.updated_at,
  projeto: dto.projeto ? ProjetoAdapter.toDomain(dto.projeto) : undefined,
  status: dto.status ? StatusAdapter.toDomain(dto.status) : undefined,
  user: dto.user ? UserAdapter.toDomain(dto.user) : undefined,
});

/**
 * @param {import('../domain-model/Tarefa').Tarefa} domain
 * @returns {Object}
 */
export const toDto = (domain) => ({
  projeto_id: domain.projetoId,
  status_id: domain.statusId,
  user_id: domain.userId,
  nome: domain.nome,
  descricao: domain.descricao,
  data_inicio: domain.dataInicio,
  data_fim: domain.dataFim,
  data_vencimento: domain.dataVencimento,
});

/**
 * @param {Array<Object>} dtos
 * @returns {Array<import('../domain-model/Tarefa').Tarefa>}
 */
export const toDomainArray = (dtos) => dtos.map(toDomain);
