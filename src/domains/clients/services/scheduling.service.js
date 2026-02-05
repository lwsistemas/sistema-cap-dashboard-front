import httpService from '../../../shared/services/http.service'

/**
 * Service para gerenciar agendamentos (reuniões e follow-ups)
 */
const SchedulingService = {
  /**
   * Agendar reunião
   * @param {Object} data - Dados da reunião
   */
  scheduleMeeting: async (data) => {
    const response = await httpService.post('/interactions/schedule-meeting', data)
    return response.data || response
  },

  /**
   * Agendar follow-up
   * @param {Object} data - Dados do follow-up
   */
  scheduleFollowup: async (data) => {
    const response = await httpService.post('/interactions/schedule-followup', data)
    return response.data || response
  },

  /**
   * Listar agendamentos pendentes
   * @param {Object} filters - Filtros (type, client_id)
   */
  listScheduled: async (filters = {}) => {
    const response = await httpService.get('/interactions/scheduled', { params: filters })
    return response.data || response
  },

  /**
   * Completar/finalizar agendamento
   * @param {string} interactionId - ID da interação
   * @param {Object} data - Dados de conclusão (outcome, notes, actual_duration_minutes)
   */
  completeScheduled: async (interactionId, data) => {
    const response = await httpService.patch(`/interactions/${interactionId}/complete`, data)
    return response.data || response
  }
}

export default SchedulingService
