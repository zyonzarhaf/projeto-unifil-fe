import * as MetodologiaAdapter from './MetodologiaAdapter';
import * as StatusAdapter from './StatusAdapter';
import * as UserAdapter from './UserAdapter';

/**
 * @param {Object} dto
 * @returns {import('../domain-model/Projeto').Projeto}
 */
export const toDomain = (dto) => ({
  id: dto.id,
  metodologiaId: dto.metodologia_id,
  statusId: dto.status_id,
  nome: dto.nome,
  descricao: dto.descricao,
  dataInicio: dto.data_inicio,
  dataFim: dto.data_fim,
  dataVencimento: dto.data_vencimento,
  createdAt: dto.created_at,
  updatedAt: dto.updated_at,
  metodologia: dto.metodologia ? MetodologiaAdapter.toDomain(dto.metodologia) : undefined,
  status: dto.status ? StatusAdapter.toDomain(dto.status) : undefined,
  users: dto.users ? UserAdapter.toDomainArray(dto.users) : undefined,
});

/**
 * @param {import('../domain-model/Projeto').Projeto} domain
 * @returns {Object}
 */
export const toDto = (domain) => ({
  metodologia_id: domain.metodologiaId,
  status_id: domain.statusId,
  nome: domain.nome,
  descricao: domain.descricao,
  data_inicio: domain.dataInicio,
  data_fim: domain.dataFim,
  data_vencimento: domain.dataVencimento,
});

/**
 * @param {Array<Object>} dtos
 * @returns {Array<import('../domain-model/Projeto').Projeto>}
 */
export const toDomainArray = (dtos) => dtos.map(toDomain);
