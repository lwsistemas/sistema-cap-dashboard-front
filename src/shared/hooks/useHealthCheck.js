import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import HealthService from '../services/health.service'

/**
 * Hook para monitorar health do backend
 * Se o backend cair, desmonta sessão e redireciona para landing page
 */
export const useHealthCheck = () => {
  const navigate = useNavigate()
  const clearAuth = useAuthStore((state) => state.clearAuth)
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

  const [isBackendAlive, setIsBackendAlive] = useState(true)
  const [failedAttempts, setFailedAttempts] = useState(0)
  const intervalRef = useRef(null)

  // Constantes
  const CHECK_INTERVAL = 30000 // 30 segundos
  const MAX_FAILED_ATTEMPTS = 3 // 3 tentativas falhas = backend morto

  // Função de verificação
  const performHealthCheck = async () => {
    console.log('🏥 Verificando health do backend...')

    const isAlive = await HealthService.check()

    if (!isAlive) {
      console.warn('⚠️ Backend não respondeu ao health check')
      setFailedAttempts((prev) => prev + 1)
    } else {
      console.log('✅ Backend está online')
      // Resetar contador de falhas
      if (failedAttempts > 0) {
        setFailedAttempts(0)
      }
      setIsBackendAlive(true)
    }
  }

  // Efeito para monitorar falhas consecutivas
  useEffect(() => {
    if (failedAttempts >= MAX_FAILED_ATTEMPTS) {
      console.error(
        `🚨 Backend morreu! ${failedAttempts} tentativas falharam consecutivamente.`
      )
      setIsBackendAlive(false)

      // Desmontar sessão
      console.log('🔓 Desmontando sessão...')
      clearAuth()

      // Redirecionar para landing page
      console.log('🏠 Redirecionando para landing page...')
      navigate('/')

      // Opcional: Recarregar página para limpar tudo
      setTimeout(() => {
        window.location.href = '/'
      }, 500)
    }
  }, [failedAttempts, clearAuth, navigate])

  // Iniciar health check periódico
  useEffect(() => {
    // Só monitorar se estiver autenticado
    if (!isAuthenticated) {
      console.log('⏸️ Health check pausado (usuário não autenticado)')
      return
    }

    console.log(
      `🚀 Iniciando health check a cada ${CHECK_INTERVAL / 1000}s (máx ${MAX_FAILED_ATTEMPTS} falhas)`
    )

    // Primeira verificação após 10s
    const initialTimeout = setTimeout(() => {
      performHealthCheck()
    }, 10000)

    // Depois a cada CHECK_INTERVAL
    intervalRef.current = setInterval(() => {
      performHealthCheck()
    }, CHECK_INTERVAL)

    // Cleanup
    return () => {
      clearTimeout(initialTimeout)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
        console.log('🛑 Health check parado')
      }
    }
  }, [isAuthenticated])

  return {
    isBackendAlive,
    failedAttempts
  }
}
