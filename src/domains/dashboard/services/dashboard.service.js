import { httpService } from '../../../shared/services/http.service'
import { API_ENDPOINTS } from '../../../config/api.config'

export const dashboardService = {
  // Obter estatísticas
  getStats: async () => {
    try {
      const response = await httpService.get(API_ENDPOINTS.DASHBOARD.STATS)
      return response
    } catch (error) {
      throw error
    }
  },

  // Obter comentários do mês
  getComments: async () => {
    try {
      const response = await httpService.get(API_ENDPOINTS.DASHBOARD.COMMENTS)
      return response
    } catch (error) {
      throw error
    }
  },

  // Obter movimentações do mês
  getMovements: async () => {
    try {
      const response = await httpService.get(API_ENDPOINTS.DASHBOARD.MOVEMENTS)
      return response
    } catch (error) {
      throw error
    }
  },

  // Obter depósitos do mês
  getDeposits: async () => {
    try {
      const response = await httpService.get(API_ENDPOINTS.DASHBOARD.DEPOSITS)
      return response
    } catch (error) {
      throw error
    }
  }
}

export default dashboardService
