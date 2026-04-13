/**
 * Application service for project management operations.
 * Orchestrates business logic and coordinates between repositories.
 * 
 * @param {Object} repositories - Object containing all required repository implementations
 * @param {Object} repositories.statusRepository - Repository for status operations
 * @param {Object} repositories.metodologiaRepository - Repository for metodologia operations
 * @param {Object} repositories.papelRepository - Repository for papel operations
 * @param {Object} repositories.projetoRepository - Repository for projeto operations
 * @param {Object} repositories.etapaRepository - Repository for etapa operations
 * @param {Object} repositories.tarefaRepository - Repository for tarefa operations
 * @param {Object} repositories.comentarioRepository - Repository for comentario operations
 * @returns {Object} Service object with business operations
 */
const ApplicationService = (repositories) => {
  const { 
    statusRepository,
    metodologiaRepository,
    papelRepository,
    projetoRepository,
    etapaRepository,
    tarefaRepository,
    comentarioRepository
  } = repositories;

  return {
    findStatus: async (params = {}) => {
      return statusRepository.findStatus(params);
    },

    getStatusById: async (id) => {
      return statusRepository.getStatusById(id);
    },

    createStatus: async (status) => {
      return statusRepository.createStatus(status);
    },

    updateStatusById: async (id, status) => {
      return statusRepository.updateStatusById(id, status);
    },

    deleteStatusById: async (id) => {
      return statusRepository.deleteStatusById(id);
    },

    findMetodologias: async (params = {}) => {
      return metodologiaRepository.findMetodologias(params);
    },

    getMetodologiaById: async (id) => {
      return metodologiaRepository.getMetodologiaById(id);
    },

    createMetodologia: async (metodologia) => {
      return metodologiaRepository.createMetodologia(metodologia);
    },

    updateMetodologiaById: async (id, metodologia) => {
      return metodologiaRepository.updateMetodologiaById(id, metodologia);
    },

    deleteMetodologiaById: async (id) => {
      return metodologiaRepository.deleteMetodologiaById(id);
    },

    findPapeis: async (params = {}) => {
      return papelRepository.findPapeis(params);
    },

    getPapelById: async (id) => {
      return papelRepository.getPapelById(id);
    },

    createProjeto: async (projeto) => {
      return projetoRepository.createProjeto(projeto);
    },

    deleteProjetoById: async (id) => {
      return projetoRepository.deleteProjetoById(id);
    },

    findProjetos: async (params = {}) => {
      return projetoRepository.findProjetos(params);
    },

    getProjetoById: async (id) => {
      return projetoRepository.getProjetoById(id);
    },

    updateProjetoById: async (id, projeto) => {
      return projetoRepository.updateProjetoById(id, projeto);
    },

    createEtapa: async (etapa) => {
      return etapaRepository.createEtapa(etapa);
    },

    deleteEtapaById: async (id) => {
      return etapaRepository.deleteEtapaById(id);
    },

    findEtapas: async (params = {}) => {
      return etapaRepository.findEtapas(params);
    },

    getEtapaById: async (id) => {
      return etapaRepository.getEtapaById(id);
    },

    updateEtapaById: async (id, etapa) => {
      return etapaRepository.updateEtapaById(id, etapa);
    },

    createTarefa: async (tarefa) => {
      return tarefaRepository.createTarefa(tarefa);
    },

    deleteTarefaById: async (id) => {
      return tarefaRepository.deleteTarefaById(id);
    },

    findTarefas: async (params = {}) => {
      return tarefaRepository.findTarefas(params);
    },

    getTarefaById: async (id) => {
      return tarefaRepository.getTarefaById(id);
    },

    updateTarefaById: async (id, tarefa) => {
      return tarefaRepository.updateTarefaById(id, tarefa);
    },

    createComentario: async (comentario) => {
      return comentarioRepository.createComentario(comentario);
    },

    deleteComentarioById: async (id) => {
      return comentarioRepository.deleteComentarioById(id);
    },

    findComentarios: async (params = {}) => {
      return comentarioRepository.findComentarios(params);
    },

    getComentarioById: async (id) => {
      return comentarioRepository.getComentarioById(id);
    },

    updateComentarioById: async (id, comentario) => {
      return comentarioRepository.updateComentarioById(id, comentario);
    },
  };
};

export default ApplicationService;
