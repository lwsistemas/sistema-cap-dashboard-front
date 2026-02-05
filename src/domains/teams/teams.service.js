import httpService from '../../shared/services/http.service'

/**
 * TEAMS SERVICE
 * Serviço para gerenciar times
 */
const TeamsService = {
  /**
   * Listar todos os times
   * @param {Object} params - Parâmetros de filtro
   * @returns {Promise<Array>} Lista de times
   */
  list: (params = {}) => {
    return httpService.get('/teams', { params }).then((r) => r.data)
  },

  /**
   * Obter time por ID
   * @param {number} id - ID do time
   * @returns {Promise<Object>} Dados do time
   */
  get: (id) => {
    return httpService.get(`/teams/${id}`).then((r) => r.data)
  },

  /**
   * Criar novo time
   * @param {Object} teamData - Dados do time
   * @returns {Promise<Object>} Time criado
   */
  create: (teamData) => {
    return httpService.post('/teams', teamData).then((r) => r.data)
  },

  /**
   * Atualizar time
   * @param {number} id - ID do time
   * @param {Object} teamData - Dados atualizados
   * @returns {Promise<Object>} Time atualizado
   */
  update: (id, teamData) => {
    return httpService.put(`/teams/${id}`, teamData).then((r) => r.data)
  },

  /**
   * Deletar time
   * @param {number} id - ID do time
   * @returns {Promise<void>}
   */
  delete: (id) => {
    return httpService.delete(`/teams/${id}`).then((r) => r.data)
  }
}

export default TeamsService
