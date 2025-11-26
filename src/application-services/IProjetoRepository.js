/**
 * @typedef {import('../domain-model/Projeto').Projeto} Projeto
 */

/**
 * @interface IProjetoRepository
 */
export class IProjetoRepository {
  /**
   * @param {Partial<Projeto>} projeto
   * @returns {Promise<Projeto>}
   */
  async createProjeto(projeto) {}

  /**
   * @param {number} id
   * @returns {Promise<void>}
   */
  async deleteProjetoById(id) {}

  /**
   * @param {Object} params
   * @returns {Promise<Array<Projeto>>}
   */
  async findProjetos(params) {}

  /**
   * @param {number} id
   * @returns {Promise<Projeto>}
   */
  async getProjetoById(id) {}

  /**
   * @param {number} id
   * @param {Partial<Projeto>} projeto
   * @returns {Promise<Projeto>}
   */
  async updateProjetoById(id, projeto) {}
}
