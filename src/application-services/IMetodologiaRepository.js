/**
 * @typedef {import('../domain-model/Metodologia').Metodologia} Metodologia
 */

/**
 * @interface IMetodologiaRepository
 */
export class IMetodologiaRepository {
  /**
   * @param {Object} params
   * @returns {Promise<Array<Metodologia>>}
   */
  async findMetodologias(params) {}

  /**
   * @param {number} id
   * @returns {Promise<Metodologia>}
   */
  async getMetodologiaById(id) {}
}
