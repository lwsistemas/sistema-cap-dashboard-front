import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useThemeStore } from '../../shared/stores/themeStore'
import { useToast } from '../../shared/hooks/useToast'
import InteractionService from './services/interaction.service'

const InteractionFollowupPage = () => {
  const { theme } = useThemeStore()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [followups, setFollowups] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all') // all, overdue, today, upcoming

  useEffect(() => {
    loadFollowups()
  }, [filter])

  const loadFollowups = async () => {
    setLoading(true)
    try {
      const data = await InteractionService.listScheduled({
        type: 'note', // Follow-ups são do tipo 'note' segundo o backend
      })
      setFollowups(data)
    } catch (error) {
      console.error('Erro ao carregar follow-ups:', error)
      showToast('Erro ao carregar follow-ups', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleViewDetail = (followupId) => {
    navigate(`/interactions/detail?id=${followupId}`)
  }

  const bgColor = theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
  const cardBg = theme === 'dark' ? 'bg-gray-800' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-gray-100' : 'text-gray-900'

  const getStatusColor = (date) => {
    if (!date) return 'bg-gray-600'
    const followupDate = new Date(date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    if (followupDate < today) return 'bg-red-600'
    if (followupDate.toDateString() === today.toDateString()) return 'bg-yellow-600'
    return 'bg-green-600'
  }

  const getStatusLabel = (date) => {
    if (!date) return 'Sem data'
    const followupDate = new Date(date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    if (followupDate < today) return 'Atrasado'
    if (followupDate.toDateString() === today.toDateString()) return 'Hoje'
    return 'Agendado'
  }

  const filteredFollowups = followups.filter((followup) => {
    if (filter === 'all') return true
    const status = getStatusLabel(followup.createdAt)
    if (filter === 'overdue') return status === 'Atrasado'
    if (filter === 'today') return status === 'Hoje'
    if (filter === 'upcoming') return status === 'Agendado'
    return true
  })

  return (
    <div className={`min-h-screen ${bgColor} ${textColor} p-6`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Follow-ups</h1>
            <p className="text-sm opacity-70 mt-1">
              Acompanhe seus contatos pendentes com leads
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded transition ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-600 hover:bg-gray-700 text-white'
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setFilter('overdue')}
              className={`px-4 py-2 rounded transition ${
                filter === 'overdue'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-600 hover:bg-gray-700 text-white'
              }`}
            >
              Atrasados
            </button>
            <button
              onClick={() => setFilter('today')}
              className={`px-4 py-2 rounded transition ${
                filter === 'today'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-600 hover:bg-gray-700 text-white'
              }`}
            >
              Hoje
            </button>
            <button
              onClick={() => setFilter('upcoming')}
              className={`px-4 py-2 rounded transition ${
                filter === 'upcoming'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-600 hover:bg-gray-700 text-white'
              }`}
            >
              Próximos
            </button>
          </div>
        </div>

        {/* Followups List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 opacity-70">Carregando follow-ups...</p>
          </div>
        ) : filteredFollowups.length === 0 ? (
          <div className={`${cardBg} rounded-lg shadow p-12 text-center`}>
            <p className="text-lg opacity-70">Nenhum follow-up encontrado</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredFollowups.map((followup) => (
              <div key={followup.id} className={`${cardBg} rounded-lg shadow p-4`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        className={`${getStatusColor(
                          followup.createdAt
                        )} text-white text-xs px-3 py-1 rounded`}
                      >
                        {getStatusLabel(followup.createdAt)}
                      </span>
                      <span className="text-sm opacity-70">
                        {followup.createdAt
                          ? new Date(followup.createdAt).toLocaleDateString('pt-BR')
                          : '-'}
                      </span>
                    </div>
                    <p className="text-sm mt-2">{followup.content || 'Sem descrição'}</p>
                    <p className="text-xs opacity-50 mt-2">
                      Lead ID: {followup.leadId} | Agente: {followup.agentId}
                    </p>
                  </div>
                  <button
                    onClick={() => handleViewDetail(followup.id)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
                  >
                    Ver Detalhes
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default InteractionFollowupPage
