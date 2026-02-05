// Configurações de API
export const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  }
}

// Configurações de WebSocket
export const WS_CONFIG = {
  url: import.meta.env.VITE_WS_URL || 'ws://localhost:3000',
  reconnectInterval: 5000,
  maxReconnectAttempts: 5
}

/**
 * NOTA: Endpoints específicos estão nos services de cada domínio
 * Este arquivo mantém apenas endpoints globais/compartilhados
 */
export const API_ENDPOINTS = {
  // Menu (usado globalmente no layout)
  MENU: '/menu'
}
