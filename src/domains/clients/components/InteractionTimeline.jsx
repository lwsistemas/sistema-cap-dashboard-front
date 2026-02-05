import { useState } from 'react'

const InteractionTimeline = ({ timeline, loading, onRefresh, theme }) => {
  // Ícones por tipo de interação
  const interactionIcons = {
    note: '📝',
    call: '📞',
    email: '📧',
    meeting: '🤝',
    status_change: '🔄',
    follow_up: '⏰',
    lead_accepted: '✅',
    lead_rejected: '❌',
    document: '📄',
    payment: '💰',
    other: '📋'
  }

  // Cores por tipo (light mode)
  const interactionColorsLight = {
    note: 'bg-blue-50 border-blue-200',
    call: 'bg-green-50 border-green-200',
    email: 'bg-purple-50 border-purple-200',
    meeting: 'bg-yellow-50 border-yellow-200',
    status_change: 'bg-orange-50 border-orange-200',
    follow_up: 'bg-pink-50 border-pink-200',
    lead_accepted: 'bg-green-50 border-green-200',
    lead_rejected: 'bg-red-50 border-red-200',
    document: 'bg-gray-50 border-gray-200',
    payment: 'bg-emerald-50 border-emerald-200',
    other: 'bg-gray-50 border-gray-200'
  }

  // Cores por tipo (dark mode)
  const interactionColorsDark = {
    note: 'bg-blue-900/30 border-blue-700',
    call: 'bg-green-900/30 border-green-700',
    email: 'bg-purple-900/30 border-purple-700',
    meeting: 'bg-yellow-900/30 border-yellow-700',
    status_change: 'bg-orange-900/30 border-orange-700',
    follow_up: 'bg-pink-900/30 border-pink-700',
    lead_accepted: 'bg-green-900/30 border-green-700',
    lead_rejected: 'bg-red-900/30 border-red-700',
    document: 'bg-slate-700 border-slate-600',
    payment: 'bg-emerald-900/30 border-emerald-700',
    other: 'bg-slate-700 border-slate-600'
  }

  const interactionColors = theme === 'dark' ? interactionColorsDark : interactionColorsLight

  // Formatar data/hora
  const formatDateTime = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'Agora mesmo'
    if (diffMins < 60) return `${diffMins} min atrás`
    if (diffHours < 24) return `${diffHours}h atrás`
    if (diffDays < 7) return `${diffDays}d atrás`

    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className={`animate-spin rounded-full h-8 w-8 border-b-2 mx-auto mb-2 ${theme === 'dark' ? 'border-blue-400' : 'border-blue-600'}`}></div>
          <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>Carregando timeline...</p>
        </div>
      </div>
    )
  }

  if (!timeline || timeline.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-4xl mb-3">📭</p>
        <p className={`mb-4 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>Nenhuma interação registrada ainda</p>
        <button
          onClick={onRefresh}
          className={`text-sm font-semibold ${theme === 'dark' ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'}`}
        >
          🔄 Atualizar
        </button>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Refresh Button */}
      <div className="flex justify-end mb-4">
        <button
          onClick={onRefresh}
          className={`text-sm font-semibold flex items-center gap-1 ${theme === 'dark' ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'}`}
        >
          <span>🔄</span>
          <span>Atualizar</span>
        </button>
      </div>

      {/* Timeline Items */}
      <div className="space-y-4">
        {timeline.map((item, index) => (
          <div key={item.id || index} className="flex gap-4">
            {/* Timeline Line */}
            <div className="flex flex-col items-center">
              {/* Icon */}
              <div className={`w-10 h-10 border-2 rounded-full flex items-center justify-center text-xl flex-shrink-0 ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}>
                {interactionIcons[item.type] || interactionIcons.other}
              </div>
              {/* Vertical Line */}
              {index < timeline.length - 1 && (
                <div className={`w-0.5 flex-1 min-h-[40px] ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-200'}`}></div>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 pb-4">
              <div
                className={`border rounded-lg p-4 ${
                  interactionColors[item.type] || interactionColors.other
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                      {item.title || getInteractionTitle(item.type)}
                    </h4>
                    <p className={`text-xs mt-1 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>
                      {formatDateTime(item.created_at)}
                      {item.user_name && ` • ${item.user_name}`}
                    </p>
                  </div>

                  {/* Badge (se importante) */}
                  {item.is_important && (
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                      ⭐ Importante
                    </span>
                  )}
                </div>

                {/* Description/Content */}
                {item.description && (
                  <p className={`text-sm mt-2 whitespace-pre-wrap ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    {item.description}
                  </p>
                )}

                {/* Metadata (status change, call duration, etc) */}
                {item.metadata && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.metadata.old_status && (
                      <span className={`text-xs px-2 py-1 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-slate-300' : 'bg-white border-gray-300 text-gray-700'}`}>
                        De: <strong>{item.metadata.old_status}</strong>
                      </span>
                    )}
                    {item.metadata.new_status && (
                      <span className={`text-xs px-2 py-1 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-slate-300' : 'bg-white border-gray-300 text-gray-700'}`}>
                        Para: <strong>{item.metadata.new_status}</strong>
                      </span>
                    )}
                    {item.metadata.duration && (
                      <span className={`text-xs px-2 py-1 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-slate-300' : 'bg-white border-gray-300 text-gray-700'}`}>
                        Duração: <strong>{item.metadata.duration}</strong>
                      </span>
                    )}
                    {item.metadata.reason && (
                      <span className={`text-xs px-2 py-1 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-slate-300' : 'bg-white border-gray-300 text-gray-700'}`}>
                        Motivo: <strong>{item.metadata.reason}</strong>
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Helper: Gerar título padrão por tipo
const getInteractionTitle = (type) => {
  const titles = {
    note: 'Nota adicionada',
    call: 'Ligação realizada',
    email: 'E-mail enviado',
    meeting: 'Reunião agendada',
    status_change: 'Status alterado',
    follow_up: 'Follow-up agendado',
    lead_accepted: 'Lead aceito',
    lead_rejected: 'Lead rejeitado',
    document: 'Documento anexado',
    payment: 'Pagamento registrado',
    other: 'Interação registrada'
  }
  return titles[type] || 'Interação'
}

export default InteractionTimeline
