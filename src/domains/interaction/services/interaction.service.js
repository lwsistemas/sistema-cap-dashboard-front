import httpService from '../../../shared/services/http.service'

/**
 * Service COMPLETO para gerenciar interações
 * Endpoints baseados no backend real (interaction.routes.js)
 */
const InteractionService = {
  // ==================== INTERAÇÕES POR CLIENTE ====================

  /**
   * Listar interações de um cliente
   * Endpoint: GET /interactions/clients/:clientId
   */
  listByClient: async (clientId, filters = {}) => {
    const response = await httpService.get(`/interactions/clients/${clientId}`, {
      params: filters
    })
    return response.data || response
  },

  /**
   * Criar nova interação para um cliente
   * Endpoint: POST /interactions/clients/:clientId
   */
  createForClient: async (clientId, data) => {
    const response = await httpService.post(`/interactions/clients/${clientId}`, data)
    return response.data || response
  },

  /**
   * Buscar jornada completa do cliente (timeline)
   * Endpoint: GET /interactions/clients/:clientId/journey
   */
  getClientJourney: async (clientId) => {
    const response = await httpService.get(`/interactions/clients/${clientId}/journey`)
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

  // ==================== CRUD BÁSICO DE INTERAÇÕES ====================

  /**
   * Buscar interação por ID
   * Endpoint: GET /interactions/:id
   */
  getById: async (id) => {
    const response = await httpService.get(`/interactions/${id}`)
    return response.data || response
  },

  /**
   * Atualizar interação
   * Endpoint: PUT /interactions/:id
   */
  update: async (id, data) => {
    const response = await httpService.put(`/interactions/${id}`, data)
    return response.data || response
  },

  /**
   * Deletar interação
   * Endpoint: DELETE /interactions/:id
   */
  delete: async (id) => {
    const response = await httpService.delete(`/interactions/${id}`)
    return response.data || response
  },

  // ==================== AGENDAMENTOS (SCHEDULING) ====================

  /**
   * Agendar reunião
   * Endpoint: POST /interactions/schedule-meeting
   */
  scheduleMeeting: async (data) => {
    const response = await httpService.post('/interactions/schedule-meeting', data)
    return response.data || response
  },

  /**
   * Agendar follow-up
   * Endpoint: POST /interactions/schedule-followup
   */
  scheduleFollowup: async (data) => {
    const response = await httpService.post('/interactions/schedule-followup', data)
    return response.data || response
  },

  /**
   * Listar agendamentos (meetings e follow-ups)
   * Endpoint: GET /interactions/scheduled
   */
  listScheduled: async (params = {}) => {
    const response = await httpService.get('/interactions/scheduled', { params })
    return response.data || response
  },

  /**
   * Marcar interação agendada como completa
   * Endpoint: PATCH /interactions/:id/complete
   */
  completeScheduled: async (interactionId, data = {}) => {
    const response = await httpService.patch(`/interactions/${interactionId}/complete`, data)
    return response.data || response
  },

  // ==================== MINHAS TAREFAS E AGENDA ====================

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
   * Listar follow-ups pendentes
   * Endpoint: GET /interactions/followups
   */
  getPendingFollowups: async (params = {}) => {
    const response = await httpService.post('/interactions/schedule-followup', { params })
    return response.data || response
  },

  // ==================== ESTATÍSTICAS ====================

  /**
   * Buscar estatísticas das interações
   * Endpoint: GET /interactions/stats
   */
  getStats: async (params = {}) => {
    const response = await httpService.get('/interactions/stats', { params })
    return response.data || response
  },

  // ==================== HELPERS (AÇÕES RÁPIDAS) ====================

  /**
   * Adicionar nota ao cliente
   */
  addNote: async (clientId, data) => {
    return await InteractionService.createForClient(clientId, {
      type: 'note',
      subject: data.content?.substring(0, 50) || 'Nota',
      description: data.content,
      is_private: false,
      metadata: {
        is_important: data.is_important || false
      }
    })
  },

  /**
   * Registrar ligação
   */
  logCall: async (clientId, data) => {
    return await InteractionService.createForClient(clientId, {
      type: 'call',
      direction: 'outbound',
      subject: 'Ligação realizada',
      description: data.notes || '',
      outcome: data.outcome || 'success',
      duration: parseDuration(data.duration),
      completed_at: new Date().toISOString()
    })
  },

  /**
   * Agendar follow-up simples (wrapper)
   */
  scheduleFollowUp: async (clientId, data) => {
    return await InteractionService.createForClient(clientId, {
      type: data.type || 'call',
      subject: 'Follow-up agendado',
      description: data.notes || '',
      scheduled_at: data.scheduled_at,
      next_followup_at: data.scheduled_at
    })
  },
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

export default InteractionService
