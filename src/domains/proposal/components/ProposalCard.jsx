import { useThemeStore } from '../../../shared/stores/themeStore'

const ProposalCard = ({ proposal, onView, onEdit, onDelete, onDuplicate }) => {
  const { theme } = useThemeStore()

  const cardBg = theme === 'dark' ? 'bg-gray-800' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-gray-100' : 'text-gray-900'

  const getStatusColor = (status) => {
    const colors = {
      draft: 'bg-gray-600',
      sent: 'bg-blue-600',
      accepted: 'bg-green-600',
      rejected: 'bg-red-600',
    }
    return colors[status] || 'bg-gray-600'
  }

  const getStatusLabel = (status) => {
    const labels = {
      draft: 'Rascunho',
      sent: 'Enviada',
      accepted: 'Aceita',
      rejected: 'Rejeitada',
    }
    return labels[status] || status
  }

  return (
    <div className={`${cardBg} ${textColor} rounded-lg shadow hover:shadow-lg transition p-4`}>
      <div className="flex items-start justify-between">
        {/* Left Section */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-semibold">{proposal.title || 'Proposta sem título'}</h3>
            <span className={`${getStatusColor(proposal.status)} text-white text-xs px-3 py-1 rounded`}>
              {getStatusLabel(proposal.status)}
            </span>
          </div>

          <p className="text-sm opacity-70 mb-3">
            {proposal.description || 'Sem descrição'}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs opacity-70">Cliente ID</p>
              <p className="font-semibold">{proposal.clientId || '-'}</p>
            </div>
            <div>
              <p className="text-xs opacity-70">Total</p>
              <p className="font-semibold text-green-600">
                R$ {proposal.total?.toFixed(2) || '0.00'}
              </p>
            </div>
            <div>
              <p className="text-xs opacity-70">Criada em</p>
              <p className="font-semibold">
                {proposal.createdAt
                  ? new Date(proposal.createdAt).toLocaleDateString('pt-BR')
                  : '-'}
              </p>
            </div>
            <div>
              <p className="text-xs opacity-70">Válida até</p>
              <p className="font-semibold">
                {proposal.validUntil
                  ? new Date(proposal.validUntil).toLocaleDateString('pt-BR')
                  : '-'}
              </p>
            </div>
          </div>
        </div>

        {/* Right Section - Actions */}
        <div className="flex flex-col gap-2 ml-4">
          <button
            onClick={() => onView(proposal.id)}
            className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition"
          >
            Ver Detalhes
          </button>
          <button
            onClick={() => onEdit(proposal.id)}
            className="px-3 py-1 bg-yellow-600 hover:bg-yellow-700 text-white text-sm rounded transition"
          >
            Editar
          </button>
          <button
            onClick={() => onDuplicate(proposal.id)}
            className="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white text-sm rounded transition"
          >
            Duplicar
          </button>
          <button
            onClick={() => onDelete(proposal.id)}
            className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded transition"
          >
            Excluir
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProposalCard
