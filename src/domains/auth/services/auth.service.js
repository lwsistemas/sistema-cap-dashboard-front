import { httpService } from '../../../shared/services/http.service'
import { API_ENDPOINTS } from '../../../config/api.config'

export const authService = {
  // Login
  login: async (credentials) => {
    try {
      const response = await httpService.post(API_ENDPOINTS.AUTH.LOGIN, credentials)
      return response
    } catch (error) {
      throw error
    }
  },

  // Register
  register: async (userData) => {
    try {
      const response = await httpService.post(API_ENDPOINTS.AUTH.REGISTER, userData)
      return response
    } catch (error) {
      throw error
    }
  },

  // Logout
  logout: async () => {
    try {
      const response = await httpService.post(API_ENDPOINTS.AUTH.LOGOUT)
      return response
    } catch (error) {
      throw error
    }
  },

  // Refresh token
  refreshToken: async () => {
    try {
      const response = await httpService.post(API_ENDPOINTS.AUTH.REFRESH_TOKEN)
      return response
    } catch (error) {
      throw error
    }
  },

  // Get current user
  me: async () => {
    try {
      const response = await httpService.get(API_ENDPOINTS.AUTH.ME)
      return response
    } catch (error) {
      throw error
    }
  },

  // Forgot password
  forgotPassword: async (email) => {
    try {
      const response = await httpService.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email })
      return response
    } catch (error) {
      throw error
    }
  },

  // Reset password
  resetPassword: async (token, password) => {
    try {
      const response = await httpService.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, { token, password })
      return response
    } catch (error) {
      throw error
    }
  }
}

export default authService
