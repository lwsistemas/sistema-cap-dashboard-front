import httpService from '../../shared/services/http.service'

/**
 * AUTH SERVICE
 * Serviço para gerenciar autenticação e autorização
 */
const AuthService = {
  /**
   * Login do usuário
   * @param {Object} credentials - { email, password }
   * @returns {Promise<Object>} { user, token, refreshToken }
   */
  login: (credentials) => {
    return httpService.post('/auth/login', credentials).then((r) => r.data)
  },

  /**
   * Registro de novo usuário
   * @param {Object} userData - Dados do usuário
   * @returns {Promise<Object>} Usuário criado
   */
  register: (userData) => {
    return httpService.post('/auth/register', userData).then((r) => r.data)
  },

  /**
   * Logout do usuário
   * @returns {Promise<void>}
   */
  logout: () => {
    return httpService.post('/auth/logout').then((r) => r.data)
  },

  /**
   * Refresh do token
   * @param {string} refreshToken
   * @returns {Promise<Object>} { token, refreshToken }
   */
  refreshToken: (refreshToken) => {
    return httpService.post('/auth/refresh-token', { refreshToken }).then((r) => r.data)
  },

  /**
   * Recuperação de senha
   * @param {string} email
   * @returns {Promise<Object>}
   */
  forgotPassword: (email) => {
    return httpService.post('/auth/forgot-password', { email }).then((r) => r.data)
  },

  /**
   * Reset de senha
   * @param {Object} data - { token, newPassword }
   * @returns {Promise<Object>}
   */
  resetPassword: (data) => {
    return httpService.post('/auth/reset-password', data).then((r) => r.data)
  },

  /**
   * Obter dados do usuário logado
   * @returns {Promise<Object>} Dados do usuário
   */
  me: () => {
    return httpService.get('/auth/me').then((r) => r.data)
  }
}

export default AuthService
