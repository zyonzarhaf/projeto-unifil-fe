/**
 * @typedef {import('../domain-model/Status').Status} Status
 */

/**
 * @interface IStatusRepository
 */
export class IStatusRepository {
  /**
   * @param {Object} params
   * @returns {Promise<Array<Status>>}
   */
  async findStatus(params) {}

  /**
   * @param {number} id
   * @returns {Promise<Status>}
   */
  async getStatusById(id) {}
}
