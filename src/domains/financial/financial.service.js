import httpService from '../../shared/services/http.service'

/**
 * FINANCIAL SERVICE
 * Serviço para gerenciar operações financeiras
 */
const FinancialService = {
  /**
   * Listar transações
   * @param {Object} params - Parâmetros de filtro
   * @returns {Promise<Array>} Lista de transações
   */
  transactions: (params = {}) => {
    return httpService.get('/financial/transactions', { params }).then((r) => r.data)
  },

  /**
   * Obter resumo financeiro
   * @param {Object} params - Parâmetros (month, year)
   * @returns {Promise<Object>} Resumo financeiro
   */
  summary: (params = {}) => {
    return httpService.get('/financial/summary', { params }).then((r) => r.data)
  },

  /**
   * Listar depósitos
   * @param {Object} params - Parâmetros de filtro
   * @returns {Promise<Array>} Lista de depósitos
   */
  deposits: (params = {}) => {
    return httpService.get('/financial/deposits', { params }).then((r) => r.data)
  },

  /**
   * Listar movimentações
   * @param {Object} params - Parâmetros de filtro
   * @returns {Promise<Array>} Lista de movimentações
   */
  movements: (params = {}) => {
    return httpService.get('/financial/movements', { params }).then((r) => r.data)
  }
}

export default FinancialService
