import httpService from '../../../shared/services/http.service'

/**
 * Service para gerenciar Funis de Vendas
 *
 * Estrutura de um Funil:
 * {
 *   id: number,
 *   name: string,
 *   description: string,
 *   is_active: boolean,
 *   stages: [
 *     {
 *       id: number,
 *       name: string,
 *       order: number,
 *       duration_days: number,
 *       conversion_rate: number
 *     }
 *   ],
 *   created_at: string,
 *   updated_at: string
 * }
 */
const FunnelService = {
  /**
   * Lista todos os funis
   * @param {object} filters - Filtros opcionais (is_active, search)
   */
  list: async (filters = {}) => {
    const response = await httpService.get('/funnels', { params: filters })
    return response
  },

  /**
   * Busca um funil por ID
   * @param {number} id - ID do funil
   */
  getById: async (id) => {
    const response = await httpService.get(`/funnels/${id}`)
    return response
  },

  /**
   * Cria um novo funil
   * @param {object} data - Dados do funil
   */
  create: async (data) => {
    const response = await httpService.post('/funnels', data)
    return response
  },

  /**
   * Atualiza um funil existente
   * @param {number} id - ID do funil
   * @param {object} data - Dados atualizados
   */
  update: async (id, data) => {
    const response = await httpService.put(`/funnels/${id}`, data)
    return response
  },

  /**
   * Deleta um funil
   * @param {number} id - ID do funil
   */
  delete: async (id) => {
    const response = await httpService.delete(`/funnels/${id}`)
    return response
  },

  /**
   * Ativa/Desativa um funil
   * @param {number} id - ID do funil
   * @param {boolean} isActive - Status desejado
   */
  toggleActive: async (id, isActive) => {
    const response = await httpService.patch(`/funnels/${id}/toggle`, {
      is_active: isActive
    })
    return response
  },

  /**
   * Duplica um funil existente
   * @param {number} id - ID do funil a ser duplicado
   */
  duplicate: async (id) => {
    const response = await httpService.post(`/funnels/${id}/duplicate`)
    return response
  },

  // ==========================================
  // STAGES (Etapas do Funil)
  // ==========================================

  /**
   * Adiciona uma nova etapa ao funil
   * @param {number} funnelId - ID do funil
   * @param {object} stageData - Dados da etapa
   */
  addStage: async (funnelId, stageData) => {
    const response = await httpService.post(`/funnels/${funnelId}/stages`, stageData)
    return response
  },

  /**
   * Atualiza uma etapa existente
   * @param {number} funnelId - ID do funil
   * @param {number} stageId - ID da etapa
   * @param {object} stageData - Dados atualizados
   */
  updateStage: async (funnelId, stageId, stageData) => {
    const response = await httpService.put(`/funnels/${funnelId}/stages/${stageId}`, stageData)
    return response
  },

  /**
   * Remove uma etapa do funil
   * @param {number} funnelId - ID do funil
   * @param {number} stageId - ID da etapa
   */
  deleteStage: async (funnelId, stageId) => {
    const response = await httpService.delete(`/funnels/${funnelId}/stages/${stageId}`)
    return response
  },

  /**
   * Reordena as etapas do funil
   * @param {number} funnelId - ID do funil
   * @param {array} stagesOrder - Array com IDs das etapas na ordem desejada
   */
  reorderStages: async (funnelId, stagesOrder) => {
    const response = await httpService.patch(`/funnels/${funnelId}/stages/reorder`, {
      stages_order: stagesOrder
    })
    return response
  },

  // ==========================================
  // ANALYTICS (Métricas e Conversão)
  // ==========================================

  /**
   * Busca métricas gerais de um funil
   * @param {number} id - ID do funil
   * @param {object} filters - Filtros de data (start_date, end_date)
   */
  getAnalytics: async (id, filters = {}) => {
    const response = await httpService.get(`/funnels/${id}/analytics`, {
      params: filters
    })
    return response
  },

  /**
   * Busca taxa de conversão entre etapas
   * @param {number} id - ID do funil
   * @param {object} filters - Filtros de data
   */
  getConversionRates: async (id, filters = {}) => {
    const response = await httpService.get(`/funnels/${id}/conversion-rates`, {
      params: filters
    })
    return response
  },

  /**
   * Busca leads em cada etapa do funil
   * @param {number} id - ID do funil
   */
  getLeadsByStage: async (id) => {
    const response = await httpService.get(`/funnels/${id}/leads-by-stage`)
    return response
  },

  /**
   * Busca tempo médio em cada etapa
   * @param {number} id - ID do funil
   * @param {object} filters - Filtros de data
   */
  getAverageStageDuration: async (id, filters = {}) => {
    const response = await httpService.get(`/funnels/${id}/stage-duration`, {
      params: filters
    })
    return response
  },

  // ==========================================
  // ACTIONS (Ações sobre Leads no Funil)
  // ==========================================

  /**
   * Move um lead para outra etapa do funil
   * @param {number} funnelId - ID do funil
   * @param {number} leadId - ID do lead
   * @param {number} newStageId - ID da nova etapa
   */
  moveLeadToStage: async (funnelId, leadId, newStageId) => {
    const response = await httpService.post(`/funnels/${funnelId}/leads/${leadId}/move`, {
      stage_id: newStageId
    })
    return response
  },

  /**
   * Remove um lead do funil
   * @param {number} funnelId - ID do funil
   * @param {number} leadId - ID do lead
   * @param {string} reason - Motivo da remoção
   */
  removeLeadFromFunnel: async (funnelId, leadId, reason = null) => {
    const response = await httpService.post(`/funnels/${funnelId}/leads/${leadId}/remove`, {
      reason
    })
    return response
  },

  /**
   * Busca histórico de um lead no funil
   * @param {number} funnelId - ID do funil
   * @param {number} leadId - ID do lead
   */
  getLeadHistory: async (funnelId, leadId) => {
    const response = await httpService.get(`/funnels/${funnelId}/leads/${leadId}/history`)
    return response
  }
}

export default FunnelService
