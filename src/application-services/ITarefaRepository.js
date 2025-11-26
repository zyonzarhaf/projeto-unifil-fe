/**
 * @typedef {import('../domain-model/Tarefa').Tarefa} Tarefa
 */

/**
 * @interface ITarefaRepository
 */
export class ITarefaRepository {
  /**
   * @param {Partial<Tarefa>} tarefa
   * @returns {Promise<Tarefa>}
   */
  async createTarefa(tarefa) {}

  /**
   * @param {number} id
   * @returns {Promise<void>}
   */
  async deleteTarefaById(id) {}

  /**
   * @param {Object} params
   * @returns {Promise<Array<Tarefa>>}
   */
  async findTarefas(params) {}

  /**
   * @param {number} id
   * @returns {Promise<Tarefa>}
   */
  async getTarefaById(id) {}

  /**
   * @param {number} id
   * @param {Partial<Tarefa>} tarefa
   * @returns {Promise<Tarefa>}
   */
  async updateTarefaById(id, tarefa) {}
}
