import httpService from '../../shared/services/http.service'

/**
 * CLIENTS SERVICE
 * Serviço completo para gerenciar clientes
 */
const ClientsService = {
  /**
   * Listar todos os clientes com filtros avançados
   * @param {Object} filters - Filtros de busca
   * @returns {Promise<Object>} Dados paginados dos clientes
   */
  list: async (filters = {}) => {
    const response = await httpService.get('/clients', { params: filters })
    return response.data
  },

  /**
   * Estatísticas de clientes
   * @returns {Promise<Object>} Estatísticas gerais
   */
  getStats: async () => {
    const response = await httpService.get('/clients/stats')
    // O interceptor já retorna response.data, então response já é o objeto correto
    return response.data || response
  },

  /**
   * Clientes sem agente atribuído
   * @returns {Promise<Array>} Lista de clientes sem agente
   */
  getUnassigned: async () => {
    const response = await httpService.get('/clients/unassigned')
    return response.data
  },

  /**
   * Obter cliente por ID
   * @param {number} id - ID do cliente
   * @returns {Promise<Object>} Dados do cliente
   */
  get: async (id) => {
    const response = await httpService.get(`/clients/${id}`)
    return response.data || response
  },

  /**
   * Alias para get() - usado em algumas páginas
   */
  getById: async (id) => {
    return ClientsService.get(id)
  },

  /**
   * Criar novo cliente
   * @param {Object} clientData - Dados do cliente
   * @returns {Promise<Object>} Cliente criado
   */
  create: async (clientData) => {
    const response = await httpService.post('/clients', clientData)
    return response.data
  },

  /**
   * Atualizar cliente
   * @param {number} id - ID do cliente
   * @param {Object} clientData - Dados atualizados
   * @returns {Promise<Object>} Cliente atualizado
   */
  update: async (id, clientData) => {
    const response = await httpService.put(`/clients/${id}`, clientData)
    return response.data
  },

  /**
   * Deletar cliente (soft delete)
   * @param {number} id - ID do cliente
   * @returns {Promise<void>}
   */
  delete: async (id) => {
    const response = await httpService.delete(`/clients/${id}`)
    return response.data
  },

  /**
   * Atualizar status do cliente
   * @param {number} id - ID do cliente
   * @param {string} status - Novo status
   * @returns {Promise<Object>} Cliente atualizado
   */
  updateStatus: async (id, status) => {
    const response = await httpService.patch(`/clients/${id}/status`, { status })
    return response.data
  },

  /**
   * Atribuir agente ao cliente
   * @param {number} id - ID do cliente
   * @param {number} agent_id - ID do agente
   * @returns {Promise<Object>} Cliente atualizado
   */
  assignAgent: async (id, agent_id) => {
    const response = await httpService.post(`/clients/${id}/assign-agent`, { agent_id })
    return response.data
  },

  /**
   * Buscar histórico do cliente (journey)
   * @param {number} id - ID do cliente
   * @returns {Promise<Array>} Histórico de atividades
   */
  getHistory: async (id) => {
    const response = await httpService.get(`/clients/${id}/history`)
    return response.data
  },

  /**
   * Adicionar interação ao cliente
   * @param {number} id - ID do cliente
   * @param {Object} data - Dados da interação
   * @returns {Promise<Object>} Interação criada
   */
  addInteraction: async (id, data) => {
    const response = await httpService.post(`/clients/${id}/interactions`, data)
    return response.data
  },

  /**
   * Importar clientes em lote
   * @param {Array} clients - Array de clientes
   * @returns {Promise<Object>} Resultado da importação
   */
  bulkImport: async (clients) => {
    const response = await httpService.post('/clients/bulk-import', { clients })
    return response.data
  },

  /**
   * Cadastro público de lead (sem autenticação)
   * @param {Object} data - Dados do lead
   * @returns {Promise<Object>} Lead criado
   */
  publicRegister: async (data) => {
    const response = await httpService.post('/clients/public/register', data)
    return response.data
  },

  /**
   * Agente aceita o lead atribuído
   * Muda status de "lead" para "active"
   * @param {number} id - ID do cliente/lead
   * @returns {Promise<Object>} Lead aceito
   */
  acceptLead: async (id) => {
    const response = await httpService.post(`/clients/${id}/accept`)
    return response.data
  },

  /**
   * Agente rejeita o lead atribuído
   * Remove atribuição e tenta redistribuir
   * @param {number} id - ID do cliente/lead
   * @param {string} reason - Motivo da rejeição (opcional)
   * @returns {Promise<Object>} Lead rejeitado
   */
  rejectLead: async (id, reason = null) => {
    const response = await httpService.post(`/clients/${id}/reject`, { reason })
    return response.data
  }
}

export default ClientsService
