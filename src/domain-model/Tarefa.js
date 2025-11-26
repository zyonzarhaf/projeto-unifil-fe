/**
 * @typedef {Object} Tarefa
 * @property {number} id
 * @property {number} projetoId
 * @property {number} statusId
 * @property {number} userId
 * @property {string} nome
 * @property {string|null} descricao
 * @property {string|null} dataInicio
 * @property {string|null} dataFim
 * @property {string|null} dataVencimento
 * @property {string} createdAt
 * @property {string} updatedAt
 * @property {import('./Projeto').Projeto} [projeto]
 * @property {import('./Status').Status} [status]
 * @property {import('./User').User} [user]
 */
