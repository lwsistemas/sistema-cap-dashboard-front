import { useThemeStore } from '../../../shared/stores/themeStore'

const InteractionCard = ({ interaction, onView, onDelete }) => {
  const { theme } = useThemeStore()

  const cardBg = theme === 'dark' ? 'bg-gray-800' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-gray-100' : 'text-gray-900'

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

  return (
    <div className={`${cardBg} ${textColor} rounded-lg shadow hover:shadow-lg transition p-4`}>
      <div className="flex items-start justify-between">
        {/* Left Section */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">{getChannelIcon(interaction.channel)}</span>
            <div>
              <div className="flex items-center gap-2">
                <span className={`${getTypeColor(interaction.type)} text-white text-xs px-2 py-1 rounded`}>
                  {interaction.type || 'N/A'}
                </span>
                <span className="text-xs opacity-70">
                  {interaction.channel || 'N/A'}
                </span>
              </div>
              <p className="text-sm opacity-70 mt-1">
                {formatDate(interaction.createdAt)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-3">
            <div>
              <p className="text-xs opacity-70">Lead ID</p>
              <p className="font-semibold">{interaction.leadId || '-'}</p>
            </div>
            <div>
              <p className="text-xs opacity-70">Agente ID</p>
              <p className="font-semibold">{interaction.agentId || '-'}</p>
            </div>
            {interaction.duration && (
              <div>
                <p className="text-xs opacity-70">Duração</p>
                <p className="font-semibold">{interaction.duration} min</p>
              </div>
            )}
          </div>

          {interaction.content && (
            <div className="mt-3">
              <p className="text-sm opacity-70 line-clamp-2">
                {interaction.content}
              </p>
            </div>
          )}
        </div>

        {/* Right Section - Actions */}
        <div className="flex flex-col gap-2 ml-4">
          <button
            onClick={() => onView(interaction.id)}
            className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition"
          >
            Ver Detalhes
          </button>
          <button
            onClick={() => onDelete(interaction.id)}
            className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded transition"
          >
            Excluir
          </button>
        </div>
      </div>
    </div>
  )
}

export default InteractionCard
