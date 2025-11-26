export class ApplicationService {
  /**
   * @param {import('./IStatusRepository').IStatusRepository} statusRepository
   * @param {import('./IMetodologiaRepository').IMetodologiaRepository} metodologiaRepository
   * @param {import('./IPapelRepository').IPapelRepository} papelRepository
   * @param {import('./IProjetoRepository').IProjetoRepository} projetoRepository
   * @param {import('./IEtapaRepository').IEtapaRepository} etapaRepository
   * @param {import('./ITarefaRepository').ITarefaRepository} tarefaRepository
   * @param {import('./IComentarioRepository').IComentarioRepository} comentarioRepository
   */
  constructor(
    statusRepository,
    metodologiaRepository,
    papelRepository,
    projetoRepository,
    etapaRepository,
    tarefaRepository,
    comentarioRepository
  ) {
    this.statusRepository = statusRepository;
    this.metodologiaRepository = metodologiaRepository;
    this.papelRepository = papelRepository;
    this.projetoRepository = projetoRepository;
    this.etapaRepository = etapaRepository;
    this.tarefaRepository = tarefaRepository;
    this.comentarioRepository = comentarioRepository;
  }

  async findStatus(params) {
    return this.statusRepository.findStatus(params);
  }

  async getStatusById(id) {
    return this.statusRepository.getStatusById(id);
  }

  async findMetodologias(params) {
    return this.metodologiaRepository.findMetodologias(params);
  }

  async getMetodologiaById(id) {
    return this.metodologiaRepository.getMetodologiaById(id);
  }

  async findPapeis(params) {
    return this.papelRepository.findPapeis(params);
  }

  async getPapelById(id) {
    return this.papelRepository.getPapelById(id);
  }

  async createProjeto(projeto) {
    return this.projetoRepository.createProjeto(projeto);
  }

  async deleteProjetoById(id) {
    return this.projetoRepository.deleteProjetoById(id);
  }

  async findProjetos(params) {
    return this.projetoRepository.findProjetos(params);
  }

  async getProjetoById(id) {
    return this.projetoRepository.getProjetoById(id);
  }

  async updateProjetoById(id, projeto) {
    return this.projetoRepository.updateProjetoById(id, projeto);
  }

  async createEtapa(etapa) {
    return this.etapaRepository.createEtapa(etapa);
  }

  async deleteEtapaById(id) {
    return this.etapaRepository.deleteEtapaById(id);
  }

  async findEtapas(params) {
    return this.etapaRepository.findEtapas(params);
  }

  async getEtapaById(id) {
    return this.etapaRepository.getEtapaById(id);
  }

  async updateEtapaById(id, etapa) {
    return this.etapaRepository.updateEtapaById(id, etapa);
  }

  async createTarefa(tarefa) {
    return this.tarefaRepository.createTarefa(tarefa);
  }

  async deleteTarefaById(id) {
    return this.tarefaRepository.deleteTarefaById(id);
  }

  async findTarefas(params) {
    return this.tarefaRepository.findTarefas(params);
  }

  async getTarefaById(id) {
    return this.tarefaRepository.getTarefaById(id);
  }

  async updateTarefaById(id, tarefa) {
    return this.tarefaRepository.updateTarefaById(id, tarefa);
  }

  async createComentario(comentario) {
    return this.comentarioRepository.createComentario(comentario);
  }

  async deleteComentarioById(id) {
    return this.comentarioRepository.deleteComentarioById(id);
  }

  async findComentarios(params) {
    return this.comentarioRepository.findComentarios(params);
  }

  async getComentarioById(id) {
    return this.comentarioRepository.getComentarioById(id);
  }

  async updateComentarioById(id, comentario) {
    return this.comentarioRepository.updateComentarioById(id, comentario);
  }
}
