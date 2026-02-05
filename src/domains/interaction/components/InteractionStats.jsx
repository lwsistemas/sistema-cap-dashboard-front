import { useEffect, useState } from 'react'
import { useThemeStore } from '../../../shared/stores/themeStore'
import { useToast } from '../../../shared/hooks/useToast'
import InteractionService from '../services/interaction.service'

const InteractionStats = ({ filters = {} }) => {
  const { theme } = useThemeStore()
  const { showToast } = useToast()

  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStats()
  }, [filters])

  const loadStats = async () => {
    setLoading(true)
    try {
      const data = await InteractionService.getStats(filters)
      setStats(data)
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error)
      showToast('Erro ao carregar estatísticas', 'error')
    } finally {
      setLoading(false)
    }
  }

  const cardBg = theme === 'dark' ? 'bg-gray-800' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-gray-100' : 'text-gray-900'

  if (loading) {
    return (
      <div className={`${cardBg} ${textColor} rounded-lg shadow p-6`}>
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-sm opacity-70">Carregando estatísticas...</p>
        </div>
      </div>
    )
  }

  if (!stats) return null

  return (
    <div className={`${cardBg} ${textColor} rounded-lg shadow p-6`}>
      <h3 className="text-xl font-bold mb-4">Estatísticas de Interações</h3>

      {/* Total Count */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-600 text-white rounded-lg p-4">
          <p className="text-sm opacity-90">Total de Interações</p>
          <p className="text-3xl font-bold mt-1">{stats.total || 0}</p>
        </div>

        <div className="bg-green-600 text-white rounded-lg p-4">
          <p className="text-sm opacity-90">Chamadas</p>
          <p className="text-3xl font-bold mt-1">{stats.byType?.call || 0}</p>
        </div>

        <div className="bg-purple-600 text-white rounded-lg p-4">
          <p className="text-sm opacity-90">E-mails</p>
          <p className="text-3xl font-bold mt-1">{stats.byType?.email || 0}</p>
        </div>

        <div className="bg-orange-600 text-white rounded-lg p-4">
          <p className="text-sm opacity-90">Reuniões</p>
          <p className="text-3xl font-bold mt-1">{stats.byType?.meeting || 0}</p>
        </div>
      </div>

      {/* By Type */}
      {stats.byType && Object.keys(stats.byType).length > 0 && (
        <div className="mb-6">
          <h4 className="font-semibold mb-3">Por Tipo</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.entries(stats.byType).map(([type, count]) => (
              <div key={type} className="border border-gray-600 rounded p-3">
                <p className="text-sm opacity-70 capitalize">{type}</p>
                <p className="text-2xl font-bold">{count}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* By Channel */}
      {stats.byChannel && Object.keys(stats.byChannel).length > 0 && (
        <div className="mb-6">
          <h4 className="font-semibold mb-3">Por Canal</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.entries(stats.byChannel).map(([channel, count]) => (
              <div key={channel} className="border border-gray-600 rounded p-3">
                <p className="text-sm opacity-70 capitalize">{channel}</p>
                <p className="text-2xl font-bold">{count}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Average Duration */}
      {stats.averageDuration && (
        <div className="border border-gray-600 rounded p-4">
          <p className="text-sm opacity-70">Duração Média</p>
          <p className="text-2xl font-bold">{stats.averageDuration} min</p>
        </div>
      )}
    </div>
  )
}

export default InteractionStats
