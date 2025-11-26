/**
 * @param {Object} dto
 * @returns {import('../domain-model/Metodologia').Metodologia}
 */
export const toDomain = (dto) => ({
  id: dto.id,
  nome: dto.nome,
  createdAt: dto.created_at,
  updatedAt: dto.updated_at,
});

/**
 * @param {import('../domain-model/Metodologia').Metodologia} domain
 * @returns {Object}
 */
export const toDto = (domain) => ({
  id: domain.id,
  nome: domain.nome,
  created_at: domain.createdAt,
  updated_at: domain.updatedAt,
});

/**
 * @param {Array<Object>} dtos
 * @returns {Array<import('../domain-model/Metodologia').Metodologia>}
 */
export const toDomainArray = (dtos) => dtos.map(toDomain);
