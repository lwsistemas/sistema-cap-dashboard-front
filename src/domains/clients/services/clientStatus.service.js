import httpService from '../../../shared/services/http.service'

/**
 * Service para gerenciar mudanças de status de clientes
 * Usa o endpoint de interações: PUT /interactions/clients/:clientId/status
 * Baseado na documentação: INTERACTIONS-API.md
 */
const ClientStatusService = {
  /**
   * Mudar status do cliente
   * Endpoint: PUT /interactions/clients/:clientId/status
   * Cria automaticamente uma interação do tipo "status_change"
   * @param {string} clientId - ID do cliente
   * @param {string} newStatus - Novo status
   * @param {string} reason - Motivo da mudança
   */
  changeStatus: async (clientId, newStatus, reason = null) => {
    const response = await httpService.put(`/interactions/clients/${clientId}/status`, {
      new_status: newStatus,
      notes: reason || ''
    })
    return response.data || response
  },

  /**
   * Mover lead para contacted
   */
  moveToContacted: async (clientId, reason = null) => {
    return ClientStatusService.changeStatus(clientId, 'contacted', reason)
  },

  /**
   * Mover para qualified
   */
  moveToQualified: async (clientId, reason = null) => {
    return ClientStatusService.changeStatus(clientId, 'qualified', reason)
  },

  /**
   * Mover para proposal
   */
  moveToProposal: async (clientId, reason = null) => {
    return ClientStatusService.changeStatus(clientId, 'proposal', reason)
  },

  /**
   * Mover para negotiation
   */
  moveToNegotiation: async (clientId, reason = null) => {
    return ClientStatusService.changeStatus(clientId, 'negotiation', reason)
  },

  /**
   * Marcar como won (ganho)
   */
  markAsWon: async (clientId, reason = null) => {
    return ClientStatusService.changeStatus(clientId, 'won', reason)
  },

  /**
   * Marcar como lost (perdido)
   */
  markAsLost: async (clientId, reason) => {
    return ClientStatusService.changeStatus(clientId, 'lost', reason)
  },

  /**
   * Mover para active
   */
  moveToActive: async (clientId, reason = null) => {
    return ClientStatusService.changeStatus(clientId, 'active', reason)
  },

  /**
   * Marcar cliente como em risco
   */
  markAsAtRisk: async (clientId, reason) => {
    return ClientStatusService.changeStatus(clientId, 'at_risk', reason)
  },

  /**
   * Marcar como churned (cancelado)
   */
  markAsChurned: async (clientId, reason) => {
    return ClientStatusService.changeStatus(clientId, 'churned', reason)
  },

  /**
   * Descartar cliente/lead
   */
  discard: async (clientId, reason) => {
    return ClientStatusService.changeStatus(clientId, 'discarded', reason)
  },

  /**
   * Obter histórico de mudanças de status
   * Usa a timeline de interações filtrando por type="status_change"
   */
  getStatusHistory: async (clientId) => {
    const response = await httpService.get(`/interactions/clients/${clientId}`, {
      params: {
        type: 'status_change'
      }
    })
    return response.data || response
  }
}

export default ClientStatusService
