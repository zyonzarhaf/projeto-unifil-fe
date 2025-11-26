/**
 * @typedef {import('../domain-model/Etapa').Etapa} Etapa
 */

/**
 * @interface IEtapaRepository
 */
export class IEtapaRepository {
  /**
   * @param {Partial<Etapa>} etapa
   * @returns {Promise<Etapa>}
   */
  async createEtapa(etapa) {}

  /**
   * @param {number} id
   * @returns {Promise<void>}
   */
  async deleteEtapaById(id) {}

  /**
   * @param {Object} params
   * @returns {Promise<Array<Etapa>>}
   */
  async findEtapas(params) {}

  /**
   * @param {number} id
   * @returns {Promise<Etapa>}
   */
  async getEtapaById(id) {}

  /**
   * @param {number} id
   * @param {Partial<Etapa>} etapa
   * @returns {Promise<Etapa>}
   */
  async updateEtapaById(id, etapa) {}
}
