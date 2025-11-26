import * as MetodologiaAdapter from './MetodologiaAdapter';

/**
 * @param {Object} dto
 * @returns {import('../domain-model/Etapa').Etapa}
 */
export const toDomain = (dto) => ({
  id: dto.id,
  nome: dto.nome,
  metodologiaId: dto.metodologia_id,
  duracao: dto.duracao,
  dataInicio: dto.data_inicio,
  dataFim: dto.data_fim,
  createdAt: dto.created_at,
  updatedAt: dto.updated_at,
  metodologia: dto.metodologia ? MetodologiaAdapter.toDomain(dto.metodologia) : undefined,
});

/**
 * @param {import('../domain-model/Etapa').Etapa} domain
 * @returns {Object}
 */
export const toDto = (domain) => ({
  nome: domain.nome,
  metodologia_id: domain.metodologiaId,
  duracao: domain.duracao,
  data_inicio: domain.dataInicio,
  data_fim: domain.dataFim,
});

/**
 * @param {Array<Object>} dtos
 * @returns {Array<import('../domain-model/Etapa').Etapa>}
 */
export const toDomainArray = (dtos) => dtos.map(toDomain);
