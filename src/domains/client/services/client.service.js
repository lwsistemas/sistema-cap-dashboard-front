import httpService from '../../../shared/services/http.service'

const ENDPOINTS = {
  BASE: '/clients',
  BY_ID: (id) => `/clients/${id}`,
  STATS: '/clients/stats',
  UNASSIGNED: '/clients/unassigned',
  HISTORY: (id) => `/clients/${id}/history`,
}

const ClientService = {
  /**
   * Lista todos os clientes (filtra automaticamente pela hierarquia do agente)
   * @param {Object} filters - Filtros opcionais
   * @returns {Promise<Array>}
   */
  list: async (filters = {}) => {
    const response = await httpService.get(ENDPOINTS.BASE, { params: filters })
    return response.data
  },

  /**
   * Busca um cliente por ID
   * @param {string|number} id - ID do cliente
   * @returns {Promise<Object>}
   */
  getById: async (id) => {
    const response = await httpService.get(ENDPOINTS.BY_ID(id))
    return response.data
  },

  /**
   * Busca estatísticas de clientes
   * @returns {Promise<Object>}
   */
  getStats: async () => {
    const response = await httpService.get(ENDPOINTS.STATS)
    return response.data
  },

  /**
   * Busca clientes não atribuídos
   * @returns {Promise<Array>}
   */
  getUnassigned: async () => {
    const response = await httpService.get(ENDPOINTS.UNASSIGNED)
    return response.data
  },

  /**
   * Busca histórico do cliente
   * @param {string|number} id - ID do cliente
   * @returns {Promise<Array>}
   */
  getHistory: async (id) => {
    const response = await httpService.get(ENDPOINTS.HISTORY(id))
    return response.data
  },
}

export default ClientService
