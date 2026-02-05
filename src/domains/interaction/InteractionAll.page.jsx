import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useThemeStore } from '../../shared/stores/themeStore'
import { useToast } from '../../shared/hooks/useToast'
import InteractionService from './services/interaction.service'
import InteractionCard from './components/InteractionCard'
import CreateInteractionModal from './components/CreateInteractionModal'

const InteractionAllPage = () => {
  const { theme } = useThemeStore()
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [interactions, setInteractions] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    type: '',
    channel: '',
    leadId: '',
    agentId: '',
    startDate: '',
    endDate: '',
  })
  const [types, setTypes] = useState([])
  const [channels, setChannels] = useState([])
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  useEffect(() => {
    loadTypes()
    loadChannels()
    loadInteractions()
  }, [])

  const loadTypes = async () => {
    try {
      const data = await InteractionService.getTypes()
      setTypes(data)
    } catch (error) {
      console.error('Erro ao carregar tipos de interação:', error)
    }
  }

  const loadChannels = async () => {
    try {
      const data = await InteractionService.getChannels()
      setChannels(data)
    } catch (error) {
      console.error('Erro ao carregar canais de interação:', error)
    }
  }

  const loadInteractions = async () => {
    setLoading(true)
    try {
      const cleanFilters = Object.entries(filters).reduce((acc, [key, value]) => {
        if (value) acc[key] = value
        return acc
      }, {})

      const data = await InteractionService.list(cleanFilters)
      setInteractions(data)
    } catch (error) {
      console.error('Erro ao carregar interações:', error)
      showToast('Erro ao carregar interações', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const handleApplyFilters = () => {
    loadInteractions()
  }

  const handleClearFilters = () => {
    setFilters({
      type: '',
      channel: '',
      leadId: '',
      agentId: '',
      startDate: '',
      endDate: '',
    })
    setTimeout(() => loadInteractions(), 0)
  }

  const handleViewDetail = (interactionId) => {
    navigate(`/interactions/detail?id=${interactionId}`)
  }

  const handleDelete = async (interactionId) => {
    if (!confirm('Tem certeza que deseja excluir esta interação?')) return

    try {
      await InteractionService.delete(interactionId)
      showToast('Interação excluída com sucesso', 'success')
      loadInteractions()
    } catch (error) {
      console.error('Erro ao excluir interação:', error)
      showToast('Erro ao excluir interação', 'error')
    }
  }

  const handleCreateSuccess = () => {
    setIsCreateModalOpen(false)
    loadInteractions()
    showToast('Interação criada com sucesso', 'success')
  }

  const bgColor = theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
  const cardBg = theme === 'dark' ? 'bg-gray-800' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
  const inputBg = theme === 'dark' ? 'bg-gray-700' : 'bg-white'
  const borderColor = theme === 'dark' ? 'border-gray-600' : 'border-gray-300'

  return (
    <div className={`min-h-screen ${bgColor} ${textColor} p-6`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Interações</h1>
            <p className="text-sm opacity-70 mt-1">
              Gerencie todas as interações com leads
            </p>
          </div>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
          >
            + Nova Interação
          </button>
        </div>

        {/* Filters */}
        <div className={`${cardBg} rounded-lg shadow p-4 mb-6`}>
          <h3 className="font-semibold mb-3">Filtros</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3">
            <select
              value={filters.type}
              onChange={(e) => handleFilterChange('type', e.target.value)}
              className={`${inputBg} ${borderColor} border rounded px-3 py-2`}
            >
              <option value="">Todos os tipos</option>
              {types.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>

            <select
              value={filters.channel}
              onChange={(e) => handleFilterChange('channel', e.target.value)}
              className={`${inputBg} ${borderColor} border rounded px-3 py-2`}
            >
              <option value="">Todos os canais</option>
              {channels.map((channel) => (
                <option key={channel.value} value={channel.value}>
                  {channel.label}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="ID do Lead"
              value={filters.leadId}
              onChange={(e) => handleFilterChange('leadId', e.target.value)}
              className={`${inputBg} ${borderColor} border rounded px-3 py-2`}
            />

            <input
              type="text"
              placeholder="ID do Agente"
              value={filters.agentId}
              onChange={(e) => handleFilterChange('agentId', e.target.value)}
              className={`${inputBg} ${borderColor} border rounded px-3 py-2`}
            />

            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => handleFilterChange('startDate', e.target.value)}
              className={`${inputBg} ${borderColor} border rounded px-3 py-2`}
            />

            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => handleFilterChange('endDate', e.target.value)}
              className={`${inputBg} ${borderColor} border rounded px-3 py-2`}
            />
          </div>

          <div className="flex gap-2 mt-3">
            <button
              onClick={handleApplyFilters}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
            >
              Aplicar Filtros
            </button>
            <button
              onClick={handleClearFilters}
              className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded transition"
            >
              Limpar
            </button>
          </div>
        </div>

        {/* Interactions List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 opacity-70">Carregando interações...</p>
          </div>
        ) : interactions.length === 0 ? (
          <div className={`${cardBg} rounded-lg shadow p-12 text-center`}>
            <p className="text-lg opacity-70">Nenhuma interação encontrada</p>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
            >
              Criar primeira interação
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {interactions.map((interaction) => (
              <InteractionCard
                key={interaction.id}
                interaction={interaction}
                onView={handleViewDetail}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

      {/* Create Modal */}
      {isCreateModalOpen && (
        <CreateInteractionModal
          onClose={() => setIsCreateModalOpen(false)}
          onSuccess={handleCreateSuccess}
          types={types}
          channels={channels}
        />
      )}
    </div>
  )
}

export default InteractionAllPage
