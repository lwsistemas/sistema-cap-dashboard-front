import { useState, useEffect } from 'react'
import { useThemeStore } from '../../../shared/stores/themeStore'
import { useToast } from '../../../shared/hooks/useToast'
import ClientService from '../../client/services/client.service'

const SelectClientModal = ({ onClose, onSelect, selectedClientId }) => {
  const { theme } = useThemeStore()
  const { showToast } = useToast()

  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    loadClients()
  }, [])

  const loadClients = async () => {
    setLoading(true)
    try {
      const data = await ClientService.list()
      setClients(data)
    } catch (error) {
      console.error('Erro ao carregar clientes:', error)
      showToast('Erro ao carregar clientes', 'error')
    } finally {
      setLoading(false)
    }
  }

  const filteredClients = clients.filter((client) => {
    const searchLower = search.toLowerCase()
    return (
      client.full_name?.toLowerCase().includes(searchLower) ||
      client.company_name?.toLowerCase().includes(searchLower) ||
      client.email?.toLowerCase().includes(searchLower) ||
      client.phone?.toLowerCase().includes(searchLower)
    )
  })

  const handleSelectClient = (client) => {
    onSelect(client)
    onClose()
  }

  const getClientStatus = (status) => {
    const statusMap = {
      lead: { label: 'Lead', color: 'bg-blue-600' },
      prospect: { label: 'Prospect', color: 'bg-purple-600' },
      active: { label: 'Ativo', color: 'bg-green-600' },
      inactive: { label: 'Inativo', color: 'bg-gray-600' },
      at_risk: { label: 'Em Risco', color: 'bg-yellow-600' },
      churned: { label: 'Perdido', color: 'bg-red-600' },
    }
    return statusMap[status] || { label: status, color: 'bg-gray-600' }
  }

  const modalBg = theme === 'dark' ? 'bg-gray-800' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
  const inputBg = theme === 'dark' ? 'bg-gray-700' : 'bg-white'
  const borderColor = theme === 'dark' ? 'border-gray-600' : 'border-gray-300'
  const cardBg = theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`${modalBg} ${textColor} rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col`}>
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-600">
          <div>
            <h2 className="text-2xl font-bold">Selecionar Cliente</h2>
            <p className="text-sm opacity-70 mt-1">
              {filteredClients.length} cliente(s) na sua mesa
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-200 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-gray-600">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nome, email ou telefone..."
            className={`w-full ${inputBg} ${borderColor} border rounded px-4 py-2`}
            autoFocus
          />
        </div>

        {/* Clients List */}
        <div className="flex-1 overflow-y-auto p-4">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 opacity-70">Carregando clientes...</p>
            </div>
          ) : filteredClients.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg opacity-70">
                {search ? 'Nenhum cliente encontrado' : 'Você ainda não tem clientes'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredClients.map((client) => {
                const statusInfo = getClientStatus(client.status)
                const isSelected = selectedClientId === client.id

                return (
                  <div
                    key={client.id}
                    onClick={() => handleSelectClient(client)}
                    className={`${cardBg} rounded-lg p-4 cursor-pointer hover:ring-2 hover:ring-blue-500 transition ${
                      isSelected ? 'ring-2 ring-green-500' : ''
                    }`}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">
                          {client.full_name || client.company_name || 'Sem nome'}
                        </h3>
                        {client.company_name && client.full_name && (
                          <p className="text-sm opacity-70">{client.company_name}</p>
                        )}
                      </div>
                      <span className={`${statusInfo.color} text-white text-xs px-2 py-1 rounded`}>
                        {statusInfo.label}
                      </span>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-2 mb-3">
                      {client.email && (
                        <div className="flex items-center gap-2 text-sm">
                          <span className="opacity-70">📧</span>
                          <span className="truncate">{client.email}</span>
                        </div>
                      )}
                      {client.phone && (
                        <div className="flex items-center gap-2 text-sm">
                          <span className="opacity-70">📱</span>
                          <span>{client.phone}</span>
                        </div>
                      )}
                      {client.whatsapp && (
                        <div className="flex items-center gap-2 text-sm">
                          <span className="opacity-70">💬</span>
                          <span>{client.whatsapp}</span>
                        </div>
                      )}
                    </div>

                    {/* Additional Info */}
                    <div className="flex items-center justify-between text-xs opacity-70 border-t border-gray-600 pt-2">
                      <span>ID: {client.id}</span>
                      {client.created_at && (
                        <span>
                          Desde {new Date(client.created_at).toLocaleDateString('pt-BR')}
                        </span>
                      )}
                    </div>

                    {/* Selected Indicator */}
                    {isSelected && (
                      <div className="mt-2 text-center text-green-500 text-sm font-semibold">
                        ✓ Selecionado
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-4 border-t border-gray-600">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded transition"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  )
}

export default SelectClientModal
