const ClientHeader = ({ client, onBack, theme }) => {
  // Status colors
  const statusColors = {
    lead: 'bg-yellow-100 text-yellow-800',
    prospect: 'bg-blue-100 text-blue-800',
    active: 'bg-green-100 text-green-800',
    at_risk: 'bg-orange-100 text-orange-800',
    discarded: 'bg-red-100 text-red-800',
    inactive: 'bg-gray-100 text-gray-800'
  }

  // Status labels
  const statusLabels = {
    lead: 'Lead',
    prospect: 'Prospect',
    active: 'Cliente Ativo',
    at_risk: 'Em Risco',
    discarded: 'Descartado',
    inactive: 'Inativo'
  }

  return (
    <div className={`rounded-lg shadow-sm p-6 mb-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'}`}>
      {/* Back Button */}
      <button
        onClick={onBack}
        className={`mb-4 flex items-center gap-2 ${theme === 'dark' ? 'text-slate-300 hover:text-white' : 'text-gray-600 hover:text-gray-800'}`}
      >
        <span>←</span>
        <span>Voltar</span>
      </button>

      {/* Client Info */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          {/* Avatar */}
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {client.full_name?.charAt(0) || '?'}
          </div>

          {/* Info */}
          <div>
            <h1 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
              {client.full_name || 'Sem nome'}
            </h1>
            <div className={`flex items-center gap-3 mt-2 text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
              <span className="flex items-center gap-1">
                <span>📞</span>
                <span>{client.phone || 'N/A'}</span>
              </span>
              <span className="flex items-center gap-1">
                <span>📧</span>
                <span>{client.email || 'N/A'}</span>
              </span>
              {client.source && (
                <span className="flex items-center gap-1">
                  <span>🎯</span>
                  <span>{client.source}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <div>
          <span
            className={`px-4 py-2 rounded-full text-sm font-semibold ${
              statusColors[client.status] || statusColors.lead
            }`}
          >
            {statusLabels[client.status] || client.status}
          </span>
        </div>
      </div>

      {/* Additional Info */}
      {client.campaign_name && (
        <div className={`mt-4 p-3 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-blue-50'}`}>
          <p className={`text-sm ${theme === 'dark' ? 'text-slate-300' : 'text-gray-600'}`}>
            <span className="font-semibold">Campanha:</span>{' '}
            {client.campaign_name}
          </p>
        </div>
      )}
    </div>
  )
}

export default ClientHeader
