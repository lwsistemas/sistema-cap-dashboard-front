import httpService from '../../shared/services/http.service'

/**
 * Service para gerenciar status de agentes em tempo real (Redis)
 *
 * Status disponíveis:
 * - available: Disponível para receber leads
 * - busy: Em atendimento
 * - away: Ausente
 * - offline: Desconectado
 */
const AgentStatusService = {
  /**
   * Define o status atual do agente
   * @param {string} status - available | busy | away | offline
   * @param {object} metadata - Dados adicionais (workstation, etc)
   */
  setStatus: async (status, metadata = {}) => {
    const response = await httpService.post('/agents/status', {
      status,
      metadata
    })
    return response.data
  },

  /**
   * Envia heartbeat para manter o agente online
   * Deve ser chamado a cada 60 segundos
   */
  sendHeartbeat: async () => {
    const response = await httpService.post('/agents/status/heartbeat')
    return response.data
  },

  /**
   * Obtém o status atual do agente logado
   */
  getMyStatus: async () => {
    const response = await httpService.get('/agents/status/me')
    return response.data
  },

  /**
   * Inicia uma chamada (muda status para busy automaticamente)
   * @param {string} callId - ID único da chamada
   * @param {number} clientId - ID do cliente
   */
  startCall: async (callId, clientId) => {
    const response = await httpService.post('/agents/call/start', {
      callId,
      clientId
    })
    return response.data
  },

  /**
   * Finaliza a chamada atual (volta status para available)
   */
  endCall: async () => {
    const response = await httpService.post('/agents/call/end')
    return response.data
  },

  /**
   * Lista todos os agentes online (Admin/Manager only)
   */
  getOnlineAgents: async () => {
    const response = await httpService.get('/agents/status/online')
    return response.data
  },

  /**
   * Lista agentes disponíveis (Admin/Manager only)
   */
  getAvailableAgents: async () => {
    const response = await httpService.get('/agents/status/available')
    return response.data
  },

  /**
   * Obtém estatísticas gerais de status (Admin/Manager only)
   */
  getStats: async () => {
    const response = await httpService.get('/agents/status/stats')
    return response.data
  }
}

export default AgentStatusService
