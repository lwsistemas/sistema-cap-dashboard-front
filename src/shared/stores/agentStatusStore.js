import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/**
 * Store global para o status do agente
 * Compartilhado entre todos os componentes
 */
export const useAgentStatusStore = create(
  persist(
    (set, get) => ({
      // State
      status: 'offline',
      currentCallId: null,
      lastActivity: null,
      loading: false,
      error: null,

      // Actions
      setStatus: (status) => {
        set({
          status,
          lastActivity: new Date().toISOString()
        })
        console.log('🔄 Status atualizado no store:', status)
      },

      setCurrentCallId: (callId) => {
        set({ currentCallId: callId })
      },

      setLoading: (loading) => {
        set({ loading })
      },

      setError: (error) => {
        set({ error })
      },

      // Getters
      getStatus: () => get().status,
      isOnline: () => ['available', 'busy', 'away'].includes(get().status),
      isAvailable: () => get().status === 'available',
      isBusy: () => get().status === 'busy'
    }),
    {
      name: 'agent-status-storage',
      partialize: (state) => ({
        status: state.status,
        currentCallId: state.currentCallId,
        lastActivity: state.lastActivity
      })
    }
  )
)

export default useAgentStatusStore
