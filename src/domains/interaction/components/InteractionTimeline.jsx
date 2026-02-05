import { useEffect, useState } from 'react'
import { useThemeStore } from '../../../shared/stores/themeStore'
import { useToast } from '../../../shared/hooks/useToast'
import InteractionService from '../services/interaction.service'

const InteractionTimeline = ({ leadId }) => {
  const { theme } = useThemeStore()
  const { showToast } = useToast()

  const [timeline, setTimeline] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (leadId) {
      loadTimeline()
    }
  }, [leadId])

  const loadTimeline = async () => {
    setLoading(true)
    try {
      const data = await InteractionService.getTimeline(leadId)
      setTimeline(data)
    } catch (error) {
      console.error('Erro ao carregar timeline:', error)
      showToast('Erro ao carregar timeline de interações', 'error')
    } finally {
      setLoading(false)
    }
  }

  const cardBg = theme === 'dark' ? 'bg-gray-800' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
  const borderColor = theme === 'dark' ? 'border-gray-600' : 'border-gray-300'

  const getTypeColor = (type) => {
    const colors = {
      call: 'bg-green-600',
      email: 'bg-blue-600',
      whatsapp: 'bg-green-500',
      sms: 'bg-purple-600',
      meeting: 'bg-orange-600',
      note: 'bg-gray-600',
    }
    return colors[type] || 'bg-gray-600'
  }

  const getChannelIcon = (channel) => {
    const icons = {
      phone: '📞',
      email: '📧',
      whatsapp: '💬',
      sms: '📱',
      video: '📹',
      in_person: '🤝',
    }
    return icons[channel] || '💬'
  }

  const formatDate = (dateString) => {
    if (!dateString) return '-'
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  if (loading) {
    return (
      <div className={`${cardBg} ${textColor} rounded-lg shadow p-6`}>
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-sm opacity-70">Carregando timeline...</p>
        </div>
      </div>
    )
  }

  if (!timeline || timeline.length === 0) {
    return (
      <div className={`${cardBg} ${textColor} rounded-lg shadow p-6`}>
        <p className="text-center opacity-70">Nenhuma interação registrada</p>
      </div>
    )
  }

  return (
    <div className={`${cardBg} ${textColor} rounded-lg shadow p-6`}>
      <h3 className="text-xl font-bold mb-4">Timeline de Interações</h3>
      <div className="space-y-4">
        {timeline.map((interaction, index) => (
          <div key={interaction.id} className="relative">
            {/* Timeline Line */}
            {index !== timeline.length - 1 && (
              <div
                className={`absolute left-4 top-10 bottom-0 w-0.5 ${
                  theme === 'dark' ? 'bg-gray-600' : 'bg-gray-300'
                }`}
              ></div>
            )}

            {/* Timeline Item */}
            <div className="flex items-start gap-3">
              {/* Icon */}
              <div className={`${getTypeColor(interaction.type)} rounded-full p-2 text-white z-10`}>
                <span className="text-lg">{getChannelIcon(interaction.channel)}</span>
              </div>

              {/* Content */}
              <div className={`flex-1 ${borderColor} border rounded-lg p-3`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`${getTypeColor(interaction.type)} text-white text-xs px-2 py-1 rounded`}>
                      {interaction.type}
                    </span>
                    <span className="text-xs opacity-70">{interaction.channel}</span>
                  </div>
                  <span className="text-xs opacity-70">{formatDate(interaction.createdAt)}</span>
                </div>

                {interaction.content && (
                  <p className="text-sm mt-2">{interaction.content}</p>
                )}

                {interaction.duration && (
                  <p className="text-xs opacity-70 mt-2">
                    Duração: {interaction.duration} min
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default InteractionTimeline
