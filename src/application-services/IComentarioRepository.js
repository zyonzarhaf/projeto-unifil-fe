/**
 * @typedef {import('../domain-model/Comentario').Comentario} Comentario
 */

/**
 * @interface IComentarioRepository
 */
export class IComentarioRepository {
  /**
   * @param {Partial<Comentario>} comentario
   * @returns {Promise<Comentario>}
   */
  async createComentario(comentario) {}

  /**
   * @param {number} id
   * @returns {Promise<void>}
   */
  async deleteComentarioById(id) {}

  /**
   * @param {Object} params
   * @returns {Promise<Array<Comentario>>}
   */
  async findComentarios(params) {}

  /**
   * @param {number} id
   * @returns {Promise<Comentario>}
   */
  async getComentarioById(id) {}

  /**
   * @param {number} id
   * @param {Partial<Comentario>} comentario
   * @returns {Promise<Comentario>}
   */
  async updateComentarioById(id, comentario) {}
}
