import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useThemeStore } from '../../shared/stores/themeStore'
import ClientsService from './clients.service'
import InteractionsService from './services/interactions.service'
import InteractionTimeline from './components/InteractionTimeline'
import QuickActions from './components/QuickActions'
import ClientHeader from './components/ClientHeader'

const ClientDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const theme = useThemeStore((state) => state.theme)

  // Estados
  const [client, setClient] = useState(null)
  const [timeline, setTimeline] = useState([])
  const [loading, setLoading] = useState(true)
  const [timelineLoading, setTimelineLoading] = useState(false)

  // Carregar dados do cliente
  useEffect(() => {
    loadClientData()
    loadTimeline()
  }, [id])

  const loadClientData = async () => {
    try {
      setLoading(true)
      const data = await ClientsService.getById(id)
      setClient(data.client || data)
    } catch (error) {
      console.error('❌ Erro ao carregar cliente:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadTimeline = async () => {
    try {
      setTimelineLoading(true)
      const data = await InteractionsService.getTimeline(id)
      setTimeline(data.journey || data.timeline || data)
    } catch (error) {
      console.error('❌ Erro ao carregar timeline:', error)
    } finally {
      setTimelineLoading(false)
    }
  }

  // Callback quando houver nova interação
  const handleNewInteraction = () => {
    loadTimeline()
    loadClientData() // Recarrega para pegar status atualizado
  }

  // Callback quando status mudar
  const handleStatusChange = (newStatus) => {
    setClient((prev) => ({ ...prev, status: newStatus }))
    loadTimeline()
  }

  if (loading) {
    return (
      <div className={`flex items-center justify-center h-full ${theme === 'dark' ? 'bg-slate-900' : 'bg-gray-50'}`}>
        <div className="text-center">
          <div className={`animate-spin rounded-full h-12 w-12 border-b-2 ${theme === 'dark' ? 'border-blue-400' : 'border-blue-600'} mx-auto mb-4`}></div>
          <p className={theme === 'dark' ? 'text-slate-300' : 'text-gray-600'}>Carregando dados do cliente...</p>
        </div>
      </div>
    )
  }

  if (!client) {
    return (
      <div className={`flex items-center justify-center h-full ${theme === 'dark' ? 'bg-slate-900' : 'bg-gray-50'}`}>
        <div className="text-center">
          <p className="text-2xl mb-4">❌</p>
          <p className={`mb-4 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-600'}`}>Cliente não encontrado</p>
          <button
            onClick={() => navigate('/clients')}
            className={`px-4 py-2 rounded-lg font-semibold ${theme === 'dark' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'} text-white`}
          >
            Voltar para Clientes
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`h-full flex flex-col p-6 ${theme === 'dark' ? 'bg-slate-900' : 'bg-gray-50'}`}>
      {/* Header do Cliente */}
      <ClientHeader client={client} onBack={() => navigate('/clients')} theme={theme} />

      {/* Content Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden">
        {/* Timeline (2/3) */}
        <div className="lg:col-span-2 flex flex-col overflow-hidden">
          <div className={`rounded-lg shadow-sm p-6 flex-1 overflow-hidden flex flex-col ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'}`}>
            <h2 className={`text-xl font-bold mb-4 flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
              <span>📋</span>
              <span>Timeline de Interações</span>
            </h2>

            <InteractionTimeline
              timeline={timeline}
              loading={timelineLoading}
              onRefresh={loadTimeline}
              theme={theme}
            />
          </div>
        </div>

        {/* Quick Actions (1/3) */}
        <div className="lg:col-span-1">
          <QuickActions
            client={client}
            onNewInteraction={handleNewInteraction}
            onStatusChange={handleStatusChange}
            theme={theme}
          />
        </div>
      </div>
    </div>
  )
}

export default ClientDetailPage
