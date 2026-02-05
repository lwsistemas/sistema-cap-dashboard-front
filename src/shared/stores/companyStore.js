import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCompanyStore = create(
  persist(
    (set) => ({
      // Company data
      company: null,
      isLoading: false,
      error: null,

      // Fetch company data
      fetchCompany: async () => {
        set({ isLoading: true, error: null })
        try {
          const response = await fetch('http://localhost:3000/api/v1/company/public', {
            headers: { 'accept': 'application/json' }
          })
          const result = await response.json()

          if (result.success) {
            set({ company: result.data, isLoading: false })
          } else {
            set({ error: 'Erro ao carregar configurações', isLoading: false })
          }
        } catch (error) {
          console.error('Erro ao buscar dados da empresa:', error)
          set({ error: error.message, isLoading: false })
        }
      },

      // Clear company data
      clearCompany: () => set({ company: null, error: null }),

      // Helpers para acessar dados específicos
      getCompanyName: () => {
        const state = useCompanyStore.getState()
        return state.company?.trading_name || state.company?.company_name || 'CAP System'
      },

      getLogo: () => {
        const state = useCompanyStore.getState()
        return state.company?.logo_url || null
      },

      getLogoSmall: () => {
        const state = useCompanyStore.getState()
        return state.company?.logo_small_url || null
      },

      getPrimaryColor: () => {
        const state = useCompanyStore.getState()
        return state.company?.primary_color || '#1e40af'
      },

      getSecondaryColor: () => {
        const state = useCompanyStore.getState()
        return state.company?.secondary_color || '#64748b'
      },

      getContact: () => {
        const state = useCompanyStore.getState()
        return {
          phone: state.company?.phone || '',
          whatsapp: state.company?.whatsapp || '',
          email: state.company?.email || '',
          website: state.company?.website || ''
        }
      },

      getSocialMedia: () => {
        const state = useCompanyStore.getState()
        return {
          facebook: state.company?.social_facebook || null,
          instagram: state.company?.social_instagram || null,
          linkedin: state.company?.social_linkedin || null,
          twitter: state.company?.social_twitter || null,
          youtube: state.company?.social_youtube || null
        }
      },

      isMaintenanceMode: () => {
        const state = useCompanyStore.getState()
        return state.company?.maintenance_mode || false
      },

      getMaintenanceMessage: () => {
        const state = useCompanyStore.getState()
        return state.company?.maintenance_message || 'Sistema em manutenção'
      }
    }),
    {
      name: 'company-storage',
      partialize: (state) => ({
        company: state.company
      })
    }
  )
)
