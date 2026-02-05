import httpService from '../../../shared/services/http.service'

const ENDPOINTS = {
  BASE: '/proposals',
  BY_ID: (id) => `/proposals/${id}`,
  BY_CLIENT: (clientId) => `/proposals/client/${clientId}`,
  BY_STATUS: (status) => `/proposals/status/${status}`,
  DRAFT: '/proposals/draft',
  SENT: '/proposals/sent',
  ACCEPTED: '/proposals/accepted',
  REJECTED: '/proposals/rejected',
  SEND: (id) => `/proposals/${id}/send`,
  ACCEPT: (id) => `/proposals/${id}/accept`,
  REJECT: (id) => `/proposals/${id}/reject`,
  DUPLICATE: (id) => `/proposals/${id}/duplicate`,
  PDF: (id) => `/proposals/${id}/pdf`,
  PREVIEW: (id) => `/proposals/${id}/preview`,
  STATS: '/proposals/stats',
  TEMPLATES: '/proposals/templates',
}

const ProposalService = {
  /**
   * Lista todas as propostas com filtros opcionais
   * @param {Object} filters - Filtros (status, clientId, agentId, startDate, endDate, page, limit)
   * @returns {Promise<Array>}
   */
  list: async (filters = {}) => {
    const response = await httpService.get(ENDPOINTS.BASE, { params: filters })
    return response.data
  },

  /**
   * Busca uma proposta por ID
   * @param {string|number} id - ID da proposta
   * @returns {Promise<Object>}
   */
  getById: async (id) => {
    const response = await httpService.get(ENDPOINTS.BY_ID(id))
    return response.data
  },

  /**
   * Lista propostas de um cliente específico
   * @param {string|number} clientId - ID do cliente
   * @returns {Promise<Array>}
   */
  getByClient: async (clientId) => {
    const response = await httpService.get(ENDPOINTS.BY_CLIENT(clientId))
    return response.data
  },

  /**
   * Lista propostas por status
   * @param {string} status - Status (draft, sent, accepted, rejected)
   * @returns {Promise<Array>}
   */
  getByStatus: async (status) => {
    const response = await httpService.get(ENDPOINTS.BY_STATUS(status))
    return response.data
  },

  /**
   * Lista propostas em rascunho
   * @returns {Promise<Array>}
   */
  getDrafts: async () => {
    const response = await httpService.get(ENDPOINTS.DRAFT)
    return response.data
  },

  /**
   * Lista propostas enviadas
   * @returns {Promise<Array>}
   */
  getSent: async () => {
    const response = await httpService.get(ENDPOINTS.SENT)
    return response.data
  },

  /**
   * Lista propostas aceitas
   * @returns {Promise<Array>}
   */
  getAccepted: async () => {
    const response = await httpService.get(ENDPOINTS.ACCEPTED)
    return response.data
  },

  /**
   * Cria uma nova proposta
   * @param {Object} data - Dados da proposta (clientId, title, description, items, total, validUntil)
   * @returns {Promise<Object>}
   */
  create: async (data) => {
    const response = await httpService.post(ENDPOINTS.BASE, data)
    return response.data
  },

  /**
   * Atualiza uma proposta existente
   * @param {string|number} id - ID da proposta
   * @param {Object} data - Dados para atualizar
   * @returns {Promise<Object>}
   */
  update: async (id, data) => {
    const response = await httpService.put(ENDPOINTS.BY_ID(id), data)
    return response.data
  },

  /**
   * Deleta uma proposta
   * @param {string|number} id - ID da proposta
   * @returns {Promise<void>}
   */
  delete: async (id) => {
    const response = await httpService.delete(ENDPOINTS.BY_ID(id))
    return response.data
  },

  /**
   * Envia uma proposta para o cliente
   * @param {string|number} id - ID da proposta
   * @param {Object} data - Dados do envio (email, message)
   * @returns {Promise<Object>}
   */
  send: async (id, data = {}) => {
    const response = await httpService.post(ENDPOINTS.SEND(id), data)
    return response.data
  },

  /**
   * Marca proposta como aceita
   * @param {string|number} id - ID da proposta
   * @returns {Promise<Object>}
   */
  accept: async (id) => {
    const response = await httpService.post(ENDPOINTS.ACCEPT(id))
    return response.data
  },

  /**
   * Marca proposta como rejeitada
   * @param {string|number} id - ID da proposta
   * @param {Object} data - Motivo da rejeição
   * @returns {Promise<Object>}
   */
  reject: async (id, data = {}) => {
    const response = await httpService.post(ENDPOINTS.REJECT(id), data)
    return response.data
  },

  /**
   * Duplica uma proposta existente
   * @param {string|number} id - ID da proposta a duplicar
   * @returns {Promise<Object>}
   */
  duplicate: async (id) => {
    const response = await httpService.post(ENDPOINTS.DUPLICATE(id))
    return response.data
  },

  /**
   * Gera PDF da proposta
   * @param {string|number} id - ID da proposta
   * @returns {Promise<Blob>}
   */
  generatePDF: async (id) => {
    const response = await httpService.get(ENDPOINTS.PDF(id), {
      responseType: 'blob',
    })
    return response.data
  },

  /**
   * Preview da proposta
   * @param {string|number} id - ID da proposta
   * @returns {Promise<Object>}
   */
  preview: async (id) => {
    const response = await httpService.get(ENDPOINTS.PREVIEW(id))
    return response.data
  },

  /**
   * Busca estatísticas de propostas
   * @param {Object} filters - Filtros (agentId, startDate, endDate)
   * @returns {Promise<Object>}
   */
  getStats: async (filters = {}) => {
    const response = await httpService.get(ENDPOINTS.STATS, { params: filters })
    return response.data
  },

  /**
   * Lista templates de propostas disponíveis
   * @returns {Promise<Array>}
   */
  getTemplates: async () => {
    const response = await httpService.get(ENDPOINTS.TEMPLATES)
    return response.data
  },
}

export default ProposalService
