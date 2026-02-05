import { useState, useEffect, useCallback } from 'react'
import ClientsService from '../../domains/clients/clients.service'
import { useAgentStatus } from './useAgentStatus'

/**
 * Hook para gerenciar notificações de novos leads
 *
 * Funcionalidades:
 * - Polling para buscar leads atribuídos ao agente
 * - Detecta novos leads e dispara overlay
 * - Gerencia widget flutuante durante atendimento
 * - Integra com sistema de status do agente
 */
export const useLeadNotification = () => {
  const { status, startCall, endCall } = useAgentStatus()

  const [pendingLead, setPendingLead] = useState(null) // Lead aguardando resposta (overlay)
  const [activeLead, setActiveLead] = useState(null) // Lead em atendimento (widget)
  const [knownLeadIds, setKnownLeadIds] = useState(new Set())
  const [isPolling, setIsPolling] = useState(false)

  // Debug: monitorar mudanças no pendingLead
  useEffect(() => {
    console.log('🔔 Hook useLeadNotification - pendingLead mudou:', pendingLead)
  }, [pendingLead])

  /**
   * Busca leads atribuídos ao agente
   */
  const checkForNewLeads = useCallback(async () => {
    // Só faz polling se agente estiver available
    if (status !== 'available') {
      console.log('⏸️ checkForNewLeads: status não é available')
      return
    }

    console.log('🔍 Buscando novos leads...')

    try {
      const response = await ClientsService.list({
        status: 'lead',
        assigned_to_me: true,
        limit: 10
      })

      console.log('📦 Resposta da API:', response)

      const leads = response.clients || response.data || response || []
      console.log(`📋 Total de leads encontrados: ${leads.length}`)
      console.log('🆔 Known Lead IDs:', Array.from(knownLeadIds))

      // Encontrar leads novos (que não estão no knownLeadIds)
      const newLeads = leads.filter(lead => !knownLeadIds.has(lead.id))
      console.log(`🆕 Leads novos detectados: ${newLeads.length}`)

      if (newLeads.length > 0) {
        console.log('✨ Lead novo:', newLeads[0])
      }

      if (newLeads.length > 0 && !pendingLead && !activeLead) {
        // Pegar o primeiro lead novo
        const newLead = newLeads[0]

        console.log('🎉 MOSTRANDO OVERLAY para lead:', newLead.id)

        // Adicionar aos conhecidos
        setKnownLeadIds(prev => new Set([...prev, newLead.id]))

        // Mostrar overlay
        setPendingLead(newLead)

        // Tocar som de notificação
        playNotificationSound()
      } else {
        if (pendingLead) console.log('⏳ Já tem lead pendente')
        if (activeLead) console.log('📞 Já tem lead ativo')
      }
    } catch (error) {
      console.error('❌ Erro ao verificar novos leads:', error)
    }
  }, [status, knownLeadIds, pendingLead, activeLead])

  /**
   * Polling automático a cada 30 segundos quando disponível
   */
  useEffect(() => {
    // Só faz polling se status for 'available'
    if (status !== 'available') {
      console.log('📊 Polling pausado (status não é available)')
      return
    }

    console.log('🟢 Polling de leads ATIVADO (30s)')

    // Primeira verificação após 5 segundos (não imediato)
    const initialTimeout = setTimeout(() => {
      checkForNewLeads()
    }, 5000)

    // Polling a cada 30 segundos
    const interval = setInterval(() => {
      checkForNewLeads()
    }, 30000)

    return () => {
      clearTimeout(initialTimeout)
      clearInterval(interval)
      console.log('🔴 Polling de leads parado')
    }
  }, [status]) // Só re-executa quando status mudar

  /**
   * Tocar som de notificação
   */
  const playNotificationSound = () => {
    try {
      const audio = new Audio('/notification.mp3')
      audio.volume = 0.5
      audio.play().catch(err => console.log('Erro ao tocar som:', err))
    } catch (error) {
      console.log('Som não disponível')
    }
  }

  /**
   * Agente aceitou o lead
   * Retorna o ID do lead para navegação
   */
  const handleAcceptLead = useCallback(async (lead) => {
    console.log('✅ Aceitando lead:', lead.id)

    try {
      // Aceitar lead no backend (muda status para active)
      await ClientsService.acceptLead(lead.id)
      console.log('✅ Lead aceito no backend')

      // Iniciar chamada (muda status do agente para busy)
      const result = await startCall(lead.id)
      console.log('📞 Resultado startCall:', result)

      // Fechar overlay
      console.log('🎯 Fechando overlay')
      setPendingLead(null)

      // Abrir widget flutuante
      console.log('🔥 Abrindo widget flutuante')
      setActiveLead(lead)

      // Retornar ID para navegação
      return lead.id
    } catch (error) {
      console.error('❌ Erro ao aceitar lead:', error)
      // Mesmo com erro, fecha overlay
      setPendingLead(null)
      throw error
    }
  }, [startCall])

  /**
   * Agente recusou o lead
   */
  const handleRejectLead = useCallback(async (lead) => {
    console.log('❌ Recusando lead:', lead.id)
    try {
      // Rejeitar lead no backend (remove atribuição e redistribui)
      await ClientsService.rejectLead(lead.id, 'Agente rejeitou o lead')
      console.log('✅ Lead rejeitado no backend')

      setPendingLead(null)
      console.log('👋 Overlay fechado')
    } catch (error) {
      console.error('❌ Erro ao recusar lead:', error)
      // Mesmo com erro, fecha overlay
      setPendingLead(null)
    }
  }, [])

  /**
   * Ver detalhes do lead
   */
  const handleViewLeadDetails = useCallback((lead) => {
    console.log('👁️ Abrindo detalhes do lead:', lead.id)
    // Fecha overlay mas não abre widget ainda
    setPendingLead(null)
    // Navegação será feita pelo componente
  }, [])

  /**
   * Finalizar atendimento
   */
  const handleEndAttendance = useCallback(async () => {
    await endCall()
    setActiveLead(null)
  }, [endCall])

  /**
   * Fechar widget manualmente
   */
  const handleCloseWidget = useCallback(() => {
    setActiveLead(null)
  }, [])

  return {
    // Estados
    pendingLead,
    activeLead,

    // Ações
    acceptLead: handleAcceptLead,
    rejectLead: handleRejectLead,
    viewLeadDetails: handleViewLeadDetails,
    endAttendance: handleEndAttendance,
    closeWidget: handleCloseWidget,

    // Controle manual
    checkForNewLeads
  }
}
