import httpService from '../../../shared/services/http.service'

/**
 * Service para gerenciar interações com clientes/leads
 * ROTAS CORRETAS do backend
 */
const InteractionsService = {
  /**
   * Listar interações de um cliente
   * Endpoint: GET /interactions/clients/:clientId
   */
  list: async (clientId, filters = {}) => {
    const response = await httpService.get(`/interactions/clients/${clientId}`, {
      params: filters
    })
    return response.data || response
  },

  /**
   * Criar nova interação
   * Endpoint: POST /interactions/clients/:clientId
   */
  create: async (clientId, data) => {
    const response = await httpService.post(`/interactions/clients/${clientId}`, data)
    return response.data || response
  },

  /**
   * Adicionar nota ao cliente
   * Endpoint: POST /interactions/clients/:clientId
   */
  addNote: async (clientId, data) => {
    const response = await httpService.post(`/interactions/clients/${clientId}`, {
      type: 'note',
      subject: data.content?.substring(0, 50) || 'Nota',
      description: data.content,
      is_private: false,
      metadata: {
        is_important: data.is_important || false
      }
    })
    return response.data || response
  },

  /**
   * Registrar ligação
   * Endpoint: POST /interactions/clients/:clientId
   */
  logCall: async (clientId, data) => {
    const response = await httpService.post(`/interactions/clients/${clientId}`, {
      type: 'call',
      direction: 'outbound',
      subject: 'Ligação realizada',
      description: data.notes || '',
      outcome: data.outcome || 'success',
      duration: parseDuration(data.duration),
      completed_at: new Date().toISOString()
    })
    return response.data || response
  },

  /**
   * Agendar follow-up
   * Endpoint: POST /interactions/clients/:clientId
   */
  scheduleFollowUp: async (clientId, data) => {
    const response = await httpService.post(`/interactions/clients/${clientId}`, {
      type: data.type || 'call',
      subject: 'Follow-up agendado',
      description: data.notes || '',
      scheduled_at: data.scheduled_at,
      next_followup_at: data.scheduled_at
    })
    return response.data || response
  },

  /**
   * Mudar status do cliente
   * Endpoint: PUT /interactions/clients/:clientId/status
   */
  changeClientStatus: async (clientId, newStatus, notes) => {
    const response = await httpService.put(`/interactions/clients/${clientId}/status`, {
      new_status: newStatus,
      notes: notes || ''
    })
    return response.data || response
  },

  /**
   * Buscar jornada completa do cliente (timeline)
   * Endpoint: GET /interactions/clients/:clientId/journey
   */
  getTimeline: async (clientId) => {
    const response = await httpService.get(`/interactions/clients/${clientId}/journey`)
    return response.data || response
  },

  /**
   * Listar follow-ups pendentes
   * Endpoint: GET /interactions/followups
   * @param {object} params - { page, limit }
   */
  getPendingFollowups: async (params = {}) => {
    const response = await httpService.get('/interactions/followups', {
      params
    })
    return response.data || response
  },

  /**
   * Obter interação por ID
   * Endpoint: GET /interactions/:id
   * @param {string} id - ID da interação
   */
  getById: async (id) => {
    const response = await httpService.get(`/interactions/${id}`)
    return response.data || response
  },

  /**
   * Atualizar interação
   * Endpoint: PUT /interactions/:id
   * @param {string} id - ID da interação
   * @param {object} data - Dados atualizados
   */
  update: async (id, data) => {
    const response = await httpService.put(`/interactions/${id}`, data)
    return response.data || response
  },

  /**
   * Deletar interação
   * Endpoint: DELETE /interactions/:id
   * @param {string} id - ID da interação
   */
  delete: async (id) => {
    const response = await httpService.delete(`/interactions/${id}`)
    return response.data || response
  },

  /**
   * Buscar minhas tarefas pendentes
   * Endpoint: GET /interactions/my-tasks
   */
  getMyTasks: async (params = {}) => {
    const response = await httpService.get('/interactions/my-tasks', { params })
    return response.data || response
  },

  /**
   * Buscar minha agenda
   * Endpoint: GET /interactions/my-schedule
   */
  getMySchedule: async (params = {}) => {
    const response = await httpService.get('/interactions/my-schedule', { params })
    return response.data || response
  },

  /**
   * Buscar estatísticas das minhas interações
   * Endpoint: GET /interactions/stats
   */
  getStats: async (params = {}) => {
    const response = await httpService.get('/interactions/stats', { params })
    return response.data || response
  },

  /**
   * Marcar interação como completa
   * Endpoint: PUT /interactions/:interactionId/complete
   */
  complete: async (interactionId) => {
    const response = await httpService.put(`/interactions/${interactionId}/complete`)
    return response.data || response
  }
}

/**
 * Helper: Converter duração texto para segundos
 * Ex: "5 minutos" -> 300, "2:30" -> 150, "1h" -> 3600
 */
function parseDuration(duration) {
  if (!duration) return 0
  if (typeof duration === 'number') return duration

  const str = duration.toLowerCase().trim()

  // Formato "MM:SS"
  if (str.includes(':')) {
    const parts = str.split(':')
    const minutes = parseInt(parts[0]) || 0
    const seconds = parseInt(parts[1]) || 0
    return minutes * 60 + seconds
  }

  // Formato com texto
  if (str.includes('h')) {
    const hours = parseFloat(str.replace(/[^\d.]/g, ''))
    return Math.floor(hours * 3600)
  }

  if (str.includes('min')) {
    const minutes = parseFloat(str.replace(/[^\d.]/g, ''))
    return Math.floor(minutes * 60)
  }

  if (str.includes('seg') || str.includes('sec')) {
    const seconds = parseFloat(str.replace(/[^\d.]/g, ''))
    return Math.floor(seconds)
  }

  // Padrão: assume minutos
  const minutes = parseFloat(str.replace(/[^\d.]/g, '')) || 0
  return Math.floor(minutes * 60)
}

export default InteractionsService
