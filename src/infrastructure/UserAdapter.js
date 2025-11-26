/**
 * @param {Object} dto
 * @returns {import('../domain-model/User').User}
 */
export const toDomain = (dto) => ({
  id: dto.id,
  name: dto.name,
  email: dto.email,
  createdAt: dto.created_at,
  updatedAt: dto.updated_at,
});

/**
 * @param {Array<Object>} dtos
 * @returns {Array<import('../domain-model/User').User>}
 */
export const toDomainArray = (dtos) => dtos.map(toDomain);
