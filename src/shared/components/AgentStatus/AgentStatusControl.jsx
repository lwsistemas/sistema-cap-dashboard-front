import { useAgentStatus } from '../../hooks/useAgentStatus'
import { useThemeStore } from '../../stores/themeStore'
import { useAuthStore } from '../../stores/authStore'

/**
 * Componente de controle de status do agente
 *
 * Exibe o status atual e permite alteração entre:
 * - available (Disponível)
 * - away (Ausente)
 * - offline (Offline)
 *
 * Status "busy" é controlado automaticamente ao iniciar/finalizar chamadas
 */
const AgentStatusControl = () => {
  const theme = useThemeStore((state) => state.theme)
  const user = useAuthStore((state) => state.user)
  const { status, loading, changeStatus } = useAgentStatus()

  // Só exibe para agentes
  if (user?.role?.toLowerCase() !== 'agent') {
    return null
  }

  const statusConfig = {
    available: {
      label: 'Disponível',
      color: 'bg-green-500',
      borderColor: 'border-green-500',
      textColor: 'text-green-600',
      icon: '🟢'
    },
    busy: {
      label: 'Em Atendimento',
      color: 'bg-yellow-500',
      borderColor: 'border-yellow-500',
      textColor: 'text-yellow-600',
      icon: '🟡'
    },
    away: {
      label: 'Ausente',
      color: 'bg-orange-500',
      borderColor: 'border-orange-500',
      textColor: 'text-orange-600',
      icon: '🟠'
    },
    offline: {
      label: 'Offline',
      color: 'bg-gray-500',
      borderColor: 'border-gray-500',
      textColor: 'text-gray-600',
      icon: '⚫'
    }
  }

  const currentStatus = statusConfig[status] || statusConfig.offline

  const handleStatusChange = async (newStatus) => {
    const success = await changeStatus(newStatus)
    if (!success) {
      alert('Erro ao alterar status. Tente novamente.')
    }
  }

  return (
    <div
      className={`p-4 rounded-xl border ${
        theme === 'dark'
          ? 'bg-slate-800 border-slate-700'
          : 'bg-white border-gray-200'
      }`}
    >
      {/* Status Atual */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${currentStatus.color} animate-pulse`}></div>
          <div>
            <p
              className={`text-xs font-medium ${
                theme === 'dark' ? 'text-slate-400' : 'text-gray-600'
              }`}
            >
              Status atual
            </p>
            <p
              className={`text-lg font-bold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}
            >
              {currentStatus.icon} {currentStatus.label}
            </p>
          </div>
        </div>
      </div>

      {/* Botões de Controle */}
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => handleStatusChange('available')}
          disabled={loading || status === 'available' || status === 'busy'}
          className={`px-3 py-2 rounded-lg font-medium text-sm transition-all ${
            status === 'available'
              ? 'bg-green-500 text-white'
              : theme === 'dark'
              ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          🟢 Disponível
        </button>

        <button
          onClick={() => handleStatusChange('away')}
          disabled={loading || status === 'away' || status === 'busy'}
          className={`px-3 py-2 rounded-lg font-medium text-sm transition-all ${
            status === 'away'
              ? 'bg-orange-500 text-white'
              : theme === 'dark'
              ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          🟠 Ausente
        </button>

        <button
          onClick={() => handleStatusChange('offline')}
          disabled={loading || status === 'offline' || status === 'busy'}
          className={`px-3 py-2 rounded-lg font-medium text-sm transition-all ${
            status === 'offline'
              ? 'bg-gray-500 text-white'
              : theme === 'dark'
              ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          ⚫ Offline
        </button>
      </div>

      {/* Info de chamada ativa */}
      {status === 'busy' && (
        <div
          className={`mt-3 p-2 rounded-lg ${
            theme === 'dark' ? 'bg-yellow-900/30 border border-yellow-700' : 'bg-yellow-50 border border-yellow-200'
          }`}
        >
          <p
            className={`text-xs font-medium ${
              theme === 'dark' ? 'text-yellow-300' : 'text-yellow-700'
            }`}
          >
            ⚠️ Você está em uma chamada ativa. Finalize para alterar o status.
          </p>
        </div>
      )}

      {/* Heartbeat indicator */}
      {['available', 'busy', 'away'].includes(status) && (
        <div className="mt-3 flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <p
            className={`text-xs font-medium ${
              theme === 'dark' ? 'text-slate-400' : 'text-gray-500'
            }`}
          >
            Heartbeat ativo
          </p>
        </div>
      )}
    </div>
  )
}

export default AgentStatusControl
