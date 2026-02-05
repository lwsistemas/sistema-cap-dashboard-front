import httpService from '../../shared/services/http.service'

/**
 * DASHBOARD SERVICE
 * Serviço para gerenciar todas as chamadas relacionadas ao Dashboard
 */
const DashboardService = {
  /**
   * Obter resumo completo do dashboard
   * @param {Object} params - Parâmetros opcionais (month, year)
   * @returns {Promise<Object>} Resumo completo do dashboard
   */
  getSummary: (params = {}) => {
    return httpService.get('/dashboard/summary', { params }).then((r) => r.data)
  },

  /**
   * Obter resumo de clientes
   * @returns {Promise<Object>} Resumo de clientes
   */
  getClients: () => {
    return httpService.get('/dashboard/clients').then((r) => r.data)
  },

  /**
   * Obter resumo de times
   * @returns {Promise<Object>} Resumo de times
   */
  getTeams: () => {
    return httpService.get('/dashboard/teams').then((r) => r.data)
  },

  /**
   * Obter resumo de agentes
   * @returns {Promise<Object>} Resumo de agentes
   */
  getAgents: () => {
    return httpService.get('/dashboard/agents').then((r) => r.data)
  },

  /**
   * Obter resumo financeiro
   * @param {Object} params - Parâmetros opcionais (month, year)
   * @returns {Promise<Object>} Resumo financeiro
   */
  getFinancial: (params = {}) => {
    return httpService.get('/dashboard/financial', { params }).then((r) => r.data)
  }
}

export default DashboardService
