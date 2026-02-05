import httpService from '../../shared/services/http.service'

/**
 * MANAGERS SERVICE
 * Serviço para gerenciar gerentes
 */
const ManagersService = {
  /**
   * Listar todos os gerentes
   * @param {Object} params - Parâmetros de filtro
   * @returns {Promise<Array>} Lista de gerentes
   */
  list: (params = {}) => {
    return httpService.get('/managers', { params }).then((r) => r.data)
  },

  /**
   * Obter gerente por ID
   * @param {number} id - ID do gerente
   * @returns {Promise<Object>} Dados do gerente
   */
  get: (id) => {
    return httpService.get(`/managers/${id}`).then((r) => r.data)
  },

  /**
   * Criar novo gerente
   * @param {Object} managerData - Dados do gerente
   * @returns {Promise<Object>} Gerente criado
   */
  create: (managerData) => {
    return httpService.post('/managers/create', managerData).then((r) => r.data)
  },

  /**
   * Atualizar gerente
   * @param {number} id - ID do gerente
   * @param {Object} managerData - Dados atualizados
   * @returns {Promise<Object>} Gerente atualizado
   */
  update: (id, managerData) => {
    return httpService.put(`/managers/${id}`, managerData).then((r) => r.data)
  },

  /**
   * Deletar gerente
   * @param {number} id - ID do gerente
   * @returns {Promise<void>}
   */
  delete: (id) => {
    return httpService.delete(`/managers/${id}`).then((r) => r.data)
  }
}

export default ManagersService
