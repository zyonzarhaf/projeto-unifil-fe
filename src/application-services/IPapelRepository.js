/**
 * @typedef {import('../domain-model/Papel').Papel} Papel
 */

/**
 * @interface IPapelRepository
 */
export class IPapelRepository {
  /**
   * @param {Object} params
   * @returns {Promise<Array<Papel>>}
   */
  async findPapeis(params) {}

  /**
   * @param {number} id
   * @returns {Promise<Papel>}
   */
  async getPapelById(id) {}
}
