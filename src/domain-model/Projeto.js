/**
 * @typedef {Object} Projeto
 * @property {number} id
 * @property {number} metodologiaId
 * @property {number} statusId
 * @property {string} nome
 * @property {string|null} descricao
 * @property {string|null} dataInicio
 * @property {string|null} dataFim
 * @property {string|null} dataVencimento
 * @property {string} createdAt
 * @property {string} updatedAt
 * @property {import('./Metodologia').Metodologia} [metodologia]
 * @property {import('./Status').Status} [status]
 * @property {Array<import('./User').User>} [users]
 */
