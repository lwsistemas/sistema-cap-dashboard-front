import { WS_CONFIG } from '../../config/api.config'

class WebSocketService {
  constructor() {
    this.ws = null
    this.reconnectAttempts = 0
    this.listeners = new Map()
    this.isConnected = false
  }

  // Conectar ao WebSocket
  connect() {
    try {
      const token = localStorage.getItem('auth_token')
      const wsUrl = `${WS_CONFIG.url}?token=${token}`

      this.ws = new WebSocket(wsUrl)

      this.ws.onopen = () => {
        console.log('WebSocket conectado')
        this.isConnected = true
        this.reconnectAttempts = 0
        this.emit('connected')
      }

      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data)
          this.handleMessage(data)
        } catch (error) {
          console.error('Erro ao processar mensagem WS:', error)
        }
      }

      this.ws.onerror = (error) => {
        console.error('Erro no WebSocket:', error)
        this.emit('error', error)
      }

      this.ws.onclose = () => {
        console.log('WebSocket desconectado')
        this.isConnected = false
        this.emit('disconnected')
        this.handleReconnect()
      }
    } catch (error) {
      console.error('Erro ao conectar WebSocket:', error)
    }
  }

  // Reconectar automaticamente
  handleReconnect() {
    if (this.reconnectAttempts < WS_CONFIG.maxReconnectAttempts) {
      this.reconnectAttempts++
      console.log(`Tentando reconectar... (${this.reconnectAttempts}/${WS_CONFIG.maxReconnectAttempts})`)

      setTimeout(() => {
        this.connect()
      }, WS_CONFIG.reconnectInterval)
    } else {
      console.error('Máximo de tentativas de reconexão atingido')
      this.emit('reconnect_failed')
    }
  }

  // Processar mensagem recebida
  handleMessage(data) {
    const { event, payload } = data

    if (event && this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => {
        callback(payload)
      })
    }

    // Emitir evento global
    this.emit('message', data)
  }

  // Enviar mensagem
  send(event, payload) {
    if (this.isConnected && this.ws) {
      const message = JSON.stringify({ event, payload })
      this.ws.send(message)
    } else {
      console.warn('WebSocket não conectado. Mensagem não enviada.')
    }
  }

  // Escutar evento específico
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, [])
    }
    this.listeners.get(event).push(callback)

    // Retornar função de cleanup
    return () => this.off(event, callback)
  }

  // Remover listener
  off(event, callback) {
    if (this.listeners.has(event)) {
      const callbacks = this.listeners.get(event)
      const index = callbacks.indexOf(callback)
      if (index > -1) {
        callbacks.splice(index, 1)
      }
    }
  }

  // Emitir evento interno
  emit(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => {
        callback(data)
      })
    }
  }

  // Desconectar
  disconnect() {
    if (this.ws) {
      this.ws.close()
      this.ws = null
      this.isConnected = false
    }
  }
}

// Singleton
export const wsService = new WebSocketService()
export default wsService
