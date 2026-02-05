import httpService from '../../shared/services/http.service'

/**
 * AGENTS SERVICE
 * Serviço para gerenciar agentes
 */
const AgentsService = {
  /**
   * Listar todos os agentes
   * @param {Object} params - Parâmetros de filtro
   * @returns {Promise<Array>} Lista de agentes
   */
  list: (params = {}) => {
    return httpService.get('/agents', { params }).then((r) => r.data)
  },

  /**
   * Obter agente por ID
   * @param {number} id - ID do agente
   * @returns {Promise<Object>} Dados do agente
   */
  get: (id) => {
    return httpService.get(`/agents/${id}`).then((r) => r.data)
  },

  /**
   * Criar novo agente
   * @param {Object} agentData - Dados do agente
   * @returns {Promise<Object>} Agente criado
   */
  create: (agentData) => {
    return httpService.post('/agents/create', agentData).then((r) => r.data)
  },

  /**
   * Atualizar agente
   * @param {number} id - ID do agente
   * @param {Object} agentData - Dados atualizados
   * @returns {Promise<Object>} Agente atualizado
   */
  update: (id, agentData) => {
    return httpService.put(`/agents/${id}`, agentData).then((r) => r.data)
  },

  /**
   * Deletar agente
   * @param {number} id - ID do agente
   * @returns {Promise<void>}
   */
  delete: (id) => {
    return httpService.delete(`/agents/${id}`).then((r) => r.data)
  }
}

export default AgentsService
