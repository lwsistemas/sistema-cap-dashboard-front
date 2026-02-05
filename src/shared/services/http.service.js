import axios from 'axios'
import { API_CONFIG } from '../../config/api.config'

// Criar instância do axios
const httpClient = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: API_CONFIG.headers
})

// ==========================================
// SISTEMA DE CONTROLE DE FALHAS CONSECUTIVAS
// ==========================================
let consecutiveFailures = 0
let lastHealthCheckTime = 0
const HEALTH_CHECK_COOLDOWN = 10000 // 10 segundos entre checks

/**
 * Verifica se o backend está realmente unhealthy
 * Checa /health/status e procura por "unhealthy", "MySQL down" ou "Queues down"
 */
const checkBackendHealth = async () => {
  // Evitar múltiplos health checks simultâneos
  const now = Date.now()
  if (now - lastHealthCheckTime < HEALTH_CHECK_COOLDOWN) {
    console.log('⏳ Health check em cooldown, pulando...')
    return { healthy: true, reason: 'cooldown' }
  }
  
  lastHealthCheckTime = now

  try {
    console.log('🏥 Verificando saúde do backend...')
    
    // Cria instância isolada sem interceptors para evitar loop
    const healthClient = axios.create({
      baseURL: API_CONFIG.baseURL.replace('/api/v1', ''), // Remove /api/v1 para acessar /health
      timeout: 5000
    })

    const response = await healthClient.get('/health/status')
    const data = response.data

    console.log('📊 Health check response:', data)

    // Verifica se está unhealthy
    if (data.status === 'unhealthy' || 
        data.message?.toLowerCase().includes('unhealthy') ||
        data.message?.toLowerCase().includes('mysql down') ||
        data.message?.toLowerCase().includes('queues down') ||
        data.mysql === false ||
        data.redis === false) {
      
      console.error('💀 Backend UNHEALTHY detectado:', data.message || data)
      return { 
        healthy: false, 
        reason: data.message || 'Backend unhealthy',
        details: data
      }
    }

    console.log('✅ Backend está saudável')
    consecutiveFailures = 0 // Resetar contador
    return { healthy: true, details: data }

  } catch (error) {
    console.error('❌ Erro ao verificar health:', error.message)
    
    // Se nem o health check responder, considerar unhealthy
    return { 
      healthy: false, 
      reason: 'Health check falhou',
      error: error.message 
    }
  }
}

/**
 * Força logout e limpa dados de autenticação
 */
const forceLogout = (reason = 'Erro de autenticação') => {
  console.warn('🚨 FORÇANDO LOGOUT:', reason)
  
  try {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth-storage')
    localStorage.removeItem('agent-status-storage')
    localStorage.removeItem('company-storage')
    sessionStorage.clear()
    console.log('🔓 Storage limpo')
  } catch (e) {
    console.error('Erro ao limpar storage:', e)
  }

  // Redirecionar
  setTimeout(() => {
    window.location.href = '/login'
  }, 500)
}

// Request interceptor - Adiciona token de autenticação
httpClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor - Trata erros globalmente COM INTELIGÊNCIA
httpClient.interceptors.response.use(
  (response) => {
    // Resetar contador de falhas em caso de sucesso
    consecutiveFailures = 0
    return response.data
  },
  async (error) => {
    console.error('🚨 HTTP Error:', error.message)

    // ==========================================
    // 1. ERRO DE REDE (Network Error)
    // ==========================================
    if (!error.response) {
      consecutiveFailures++
      console.error(`❌ Falha de rede detectada (${consecutiveFailures} consecutivas)`)

      // Só deslogar após 3 falhas consecutivas E confirmar unhealthy
      if (consecutiveFailures >= 3) {
        console.warn('⚠️ 3 falhas consecutivas detectadas, verificando saúde do backend...')
        
        const healthCheck = await checkBackendHealth()
        
        if (!healthCheck.healthy) {
          console.error('💀 Backend confirmado como UNHEALTHY:', healthCheck.reason)
          forceLogout(`Backend unhealthy: ${healthCheck.reason}`)
        } else {
          console.log('✅ Backend está saudável, resetando contador de falhas')
          consecutiveFailures = 0
        }
      } else {
        console.log(`⏳ Aguardando mais falhas antes de deslogar (${consecutiveFailures}/3)`)
      }

      return Promise.reject({
        status: 0,
        message: 'Falha de conexão. Tentando reconectar...',
        data: null
      })
    }

    // ==========================================
    // 2. ERRO 401 - Token Inválido/Expirado
    // ==========================================
    if (error.response?.status === 401) {
      console.warn('⚠️ Token inválido ou expirado (401)')
      
      // 401 = sempre deslogar (token expirado de verdade)
      forceLogout('Token expirado')
    }

    // ==========================================
    // 3. ERRO 503 - Service Unavailable
    // ==========================================
    if (error.response?.status === 503) {
      console.error('💥 Erro 503 - Service Unavailable')
      
      // Verificar se backend está realmente unhealthy
      const healthCheck = await checkBackendHealth()
      
      if (!healthCheck.healthy) {
        console.error('💀 Backend unhealthy confirmado via 503')
        forceLogout(`Backend unhealthy: ${healthCheck.reason}`)
      } else {
        console.log('✅ Erro 503 temporário, backend ainda está operacional')
      }
    }

    // ==========================================
    // 4. OUTROS ERROS DE SERVIDOR (500+)
    // ==========================================
    if (error.response?.status >= 500) {
      console.error('💥 Erro no servidor:', error.response.status, error.response.data)
      // Não desloga - pode ser erro pontual
    }

    // Retorna erro formatado
    return Promise.reject({
      status: error.response?.status,
      message: error.response?.data?.message || 'Erro desconhecido',
      data: error.response?.data
    })
  }
)

// Métodos HTTP
export const httpService = {
  get: (url, config) => httpClient.get(url, config),
  post: (url, data, config) => httpClient.post(url, data, config),
  put: (url, data, config) => httpClient.put(url, data, config),
  patch: (url, data, config) => httpClient.patch(url, data, config),
  delete: (url, config) => httpClient.delete(url, config)
}

export default httpService
