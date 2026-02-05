import { useState, useEffect, useCallback, useRef } from 'react'
import AgentStatusService from '../../domains/agents/agentStatus.service'
import { useAuthStore } from '../stores/authStore'
import { useAgentStatusStore } from '../stores/agentStatusStore'

/**
 * Hook para gerenciar o status do agente e heartbeat automático
 *
 * Funcionalidades:
 * - Gerencia status do agente (available, busy, away, offline)
 * - Envia heartbeat automático a cada 60 segundos
 * - Sincroniza status com o servidor
 * - Para heartbeat quando agente fica offline
 *
 * @returns {object} { status, loading, error, changeStatus, startCall, endCall, refreshStatus }
 */
export const useAgentStatus = () => {
  const user = useAuthStore((state) => state.user)
  const isAgent = true // Temporariamente liberado para todos testarem

  // Usar store global ao invés de estado local
  const status = useAgentStatusStore((state) => state.status)
  const currentCallId = useAgentStatusStore((state) => state.currentCallId)
  const setStatusGlobal = useAgentStatusStore((state) => state.setStatus)
  const setCurrentCallIdGlobal = useAgentStatusStore((state) => state.setCurrentCallId)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const heartbeatIntervalRef = useRef(null)
  const isUnmountedRef = useRef(false)
  const isHeartbeatRunningRef = useRef(false)

  /**
   * Carrega o status atual do agente
   */
  const refreshStatus = useCallback(async () => {
    // TEMPORARIAMENTE DESABILITADO PARA DEBUG
    console.log('⚠️ refreshStatus foi chamado mas está desabilitado')
    return

    /*
    if (!isAgent) return

    try {
      const response = await AgentStatusService.getMyStatus()
      if (!isUnmountedRef.current) {
        setStatusGlobal(response.status || 'offline')
        setCurrentCallIdGlobal(response.current_call_id || null)
        setError(null)
      }
    } catch (err) {
      console.error('Erro ao carregar status:', err)
      if (!isUnmountedRef.current) {
        setError(err.message)
        setStatusGlobal('offline')
      }
    }
    */
  }, [])

  /**
   * Altera o status do agente
   */
  const changeStatus = useCallback(async (newStatus, metadata = {}) => {
    // Remove checagem isAgent temporariamente para debug
    // if (!isAgent) return

    try {
      setLoading(true)
      setError(null)

      console.log('🔄 Alterando status para:', newStatus)

      // Atualiza localmente primeiro (otimista)
      setStatusGlobal(newStatus)

      await AgentStatusService.setStatus(newStatus, metadata)

      console.log('✅ Status alterado com sucesso para:', newStatus)

      return true
    } catch (err) {
      console.error('❌ Erro ao alterar status:', err)
      if (!isUnmountedRef.current) {
        setError(err.message)
        // Reverte para offline em caso de erro
        setStatusGlobal('offline')
      }
      return false
    } finally {
      if (!isUnmountedRef.current) {
        setLoading(false)
      }
    }
  }, [])

  /**
   * Inicia uma chamada
   */
  const startCall = useCallback(async (clientId) => {
    if (!isAgent) return

    try {
      setLoading(true)
      setError(null)

      const callId = `call_${Date.now()}_${clientId}`
      await AgentStatusService.startCall(callId, clientId)

      if (!isUnmountedRef.current) {
        setStatusGlobal('busy')
        setCurrentCallIdGlobal(callId)
      }

      return { success: true, callId }
    } catch (err) {
      console.error('Erro ao iniciar chamada:', err)
      if (!isUnmountedRef.current) {
        setError(err.message)
      }
      return { success: false, error: err.message }
    } finally {
      if (!isUnmountedRef.current) {
        setLoading(false)
      }
    }
  }, [isAgent])

  /**
   * Finaliza a chamada atual
   */
  const endCall = useCallback(async () => {
    if (!isAgent) return

    try {
      setLoading(true)
      setError(null)

      await AgentStatusService.endCall()

      if (!isUnmountedRef.current) {
        setStatusGlobal('available')
        setCurrentCallIdGlobal(null)
      }

      return true
    } catch (err) {
      console.error('Erro ao finalizar chamada:', err)
      if (!isUnmountedRef.current) {
        setError(err.message)
      }
      return false
    } finally {
      if (!isUnmountedRef.current) {
        setLoading(false)
      }
    }
  }, [isAgent])

  /**
   * Envia heartbeat com retry (até 3 tentativas)
   */
  const sendHeartbeat = useCallback(async (retryCount = 0) => {
    try {
      await AgentStatusService.sendHeartbeat()
      console.log('❤️ Heartbeat enviado com sucesso')
    } catch (err) {
      console.error(`❌ Erro no heartbeat (tentativa ${retryCount + 1}/3):`, err)
      
      // Retry até 3 tentativas com delay exponencial
      if (retryCount < 2) {
        const delay = Math.pow(2, retryCount) * 2000 // 2s, 4s, 8s
        console.log(`⏳ Retry em ${delay / 1000}s...`)
        setTimeout(() => {
          sendHeartbeat(retryCount + 1)
        }, delay)
      } else {
        console.error('💀 Heartbeat falhou após 3 tentativas')
        // Não faz nada - httpService vai tratar o erro de autenticação se necessário
      }
    }
  }, [])

  /**
   * Inicia o heartbeat automático
   */
  const startHeartbeat = useCallback(() => {
    // Evitar múltiplos timers
    if (isHeartbeatRunningRef.current) {
      console.log('⚠️ Heartbeat já está rodando')
      return
    }

    // Limpar intervalo anterior se existir
    if (heartbeatIntervalRef.current) {
      clearInterval(heartbeatIntervalRef.current)
    }

    isHeartbeatRunningRef.current = true

    // Enviar heartbeat a cada 60 segundos
    heartbeatIntervalRef.current = setInterval(() => {
      sendHeartbeat()
    }, 60000) // 60 segundos

    console.log('🟢 Heartbeat iniciado (60s)')
  }, [sendHeartbeat])

  /**
   * Para o heartbeat automático
   */
  const stopHeartbeat = useCallback(() => {
    if (heartbeatIntervalRef.current) {
      clearInterval(heartbeatIntervalRef.current)
      heartbeatIntervalRef.current = null
      isHeartbeatRunningRef.current = false
      console.log('🔴 Heartbeat parado')
    }
  }, [])

  /**
   * Carregar status inicial e configurar heartbeat
   */
  useEffect(() => {
    if (!isAgent) return

    // Carregar status inicial APENAS UMA VEZ
    const hasLoaded = sessionStorage.getItem('agent-status-loaded')
    if (!hasLoaded) {
      refreshStatus()
      sessionStorage.setItem('agent-status-loaded', 'true')
    }

    // Cleanup na desmontagem
    return () => {
      isUnmountedRef.current = true
      stopHeartbeat()
    }
  }, []) // Array vazio = roda apenas 1x

  /**
   * Gerenciar heartbeat baseado no status
   * Apenas envia heartbeat se status for available, busy ou away
   */
  useEffect(() => {
    if (!isAgent) return

    const shouldSendHeartbeat = ['available', 'busy', 'away'].includes(status)

    if (shouldSendHeartbeat) {
      startHeartbeat()
    } else {
      stopHeartbeat()
    }

    return () => {
      stopHeartbeat()
    }
  }, [status, isAgent, startHeartbeat, stopHeartbeat])

  return {
    status,
    loading,
    error,
    currentCallId,
    isInCall: !!currentCallId,
    changeStatus,
    startCall,
    endCall,
    refreshStatus
  }
}
