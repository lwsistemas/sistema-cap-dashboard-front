import axios from 'axios'
import { API_CONFIG } from '../../config/api.config'

/**
 * Service para verificar health do backend
 * IMPORTANTE: Os endpoints /health e /readiness estão na RAIZ (não em /api/v1)
 */
const HealthService = {
  /**
   * Verificar se o backend está online
   * Endpoint: GET /health (na raiz, não /api/v1/health)
   * @returns {Promise<boolean>}
   */
  check: async () => {
    try {
      // Usar axios diretamente para não usar o baseURL do httpService
      // Remove /api/v1 do final para acessar a raiz
      const baseUrl = API_CONFIG.baseURL.replace('/api/v1', '')

      const response = await axios.get(`${baseUrl}/health`, {
        timeout: 5000 // 5 segundos de timeout
      })

      console.log('✅ Health check OK:', response.data)
      return response.status === 200
    } catch (error) {
      console.error('❌ Backend health check failed:', error.message)
      return false
    }
  },

  /**
   * Readiness check (verifica dependências como DB, Redis, etc)
   * Endpoint: GET /readiness (na raiz, não /api/v1/readiness)
   * @returns {Promise<boolean>}
   */
  readiness: async () => {
    try {
      const baseUrl = API_CONFIG.baseURL.replace('/api/v1', '')

      const response = await axios.get(`${baseUrl}/readiness`, {
        timeout: 5000
      })

      console.log('✅ Readiness check OK:', response.data)
      return response.status === 200
    } catch (error) {
      console.error('❌ Backend readiness check failed:', error.message)
      return false
    }
  }
}

export default HealthService
