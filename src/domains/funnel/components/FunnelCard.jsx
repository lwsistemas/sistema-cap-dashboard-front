import { useState } from 'react'

/**
 * Card de Funil na listagem
 */
const FunnelCard = ({
  funnel,
  theme,
  onViewBuilder,
  onViewAnalytics,
  onDuplicate,
  onDelete,
  onToggleActive
}) => {
  const [showMenu, setShowMenu] = useState(false)

  const totalStages = funnel.stages?.length || 0
  const avgConversionRate = funnel.avg_conversion_rate || 0
  const totalLeads = funnel.total_leads || 0

  return (
    <div
      className={`rounded-lg shadow-sm p-6 transition-all hover:shadow-lg ${
        theme === 'dark' ? 'bg-slate-800' : 'bg-white'
      } ${!funnel.is_active ? 'opacity-60' : ''}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3
              className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}
            >
              {funnel.name}
            </h3>
            {funnel.is_active ? (
              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-semibold">
                ✅ Ativo
              </span>
            ) : (
              <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full font-semibold">
                ⏸️ Inativo
              </span>
            )}
          </div>

          {funnel.description && (
            <p
              className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}
            >
              {funnel.description}
            </p>
          )}
        </div>

        {/* Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className={`p-2 rounded-lg transition-colors ${
              theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-100'
            }`}
          >
            <span className="text-xl">⋮</span>
          </button>

          {showMenu && (
            <div
              className={`absolute right-0 mt-2 w-48 rounded-lg shadow-lg py-2 z-10 ${
                theme === 'dark' ? 'bg-slate-700' : 'bg-white'
              }`}
            >
              <button
                onClick={() => {
                  onToggleActive(funnel.id, funnel.is_active)
                  setShowMenu(false)
                }}
                className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                  theme === 'dark'
                    ? 'text-slate-300 hover:bg-slate-600'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {funnel.is_active ? '⏸️ Desativar' : '▶️ Ativar'}
              </button>
              <button
                onClick={() => {
                  onDuplicate(funnel.id)
                  setShowMenu(false)
                }}
                className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                  theme === 'dark'
                    ? 'text-slate-300 hover:bg-slate-600'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                📋 Duplicar
              </button>
              <button
                onClick={() => {
                  if (confirm('Tem certeza que deseja deletar este funil?')) {
                    onDelete(funnel.id)
                  }
                  setShowMenu(false)
                }}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                🗑️ Deletar
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div
          className={`text-center p-3 rounded-lg ${
            theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'
          }`}
        >
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
            {totalStages}
          </p>
          <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
            Etapas
          </p>
        </div>

        <div
          className={`text-center p-3 rounded-lg ${
            theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'
          }`}
        >
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
            {totalLeads}
          </p>
          <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
            Leads
          </p>
        </div>

        <div
          className={`text-center p-3 rounded-lg ${
            theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'
          }`}
        >
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
            {avgConversionRate}%
          </p>
          <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
            Conversão
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => onViewBuilder(funnel.id)}
          className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
        >
          <span>🔧</span>
          <span>Construtor</span>
        </button>

        <button
          onClick={() => onViewAnalytics(funnel.id)}
          className="bg-purple-500 hover:bg-purple-600 text-white py-2 px-4 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
        >
          <span>📊</span>
          <span>Analytics</span>
        </button>
      </div>

      {/* Footer */}
      <div className={`mt-4 pt-4 border-t ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <p className={`text-xs ${theme === 'dark' ? 'text-slate-500' : 'text-gray-500'}`}>
          Criado em {new Date(funnel.created_at).toLocaleDateString('pt-BR')}
        </p>
      </div>
    </div>
  )
}

export default FunnelCard
