import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useThemeStore } from '../../shared/stores/themeStore'
import ClientsService from './clients.service'
import { useToast } from '../../shared/hooks/useToast'
import ToastContainer from '../../shared/components/Notification/ToastContainer'
import ConfirmDialog from '../../shared/components/Notification/ConfirmDialog'

const ClientsPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const theme = useThemeStore((state) => state.theme)
  const { toast, toasts, removeToast } = useToast()

  // States
  const [clients, setClients] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [editingClient, setEditingClient] = useState(null)
  const [confirmDialog, setConfirmDialog] = useState(null)
  const [selectedClient, setSelectedClient] = useState(null)
  const [showHistoryModal, setShowHistoryModal] = useState(false)

  // Filtros
  const [filters, setFilters] = useState({
    page: 1,
    limit: 20,
    status: '',
    client_type: '',
    assigned_agent_id: '',
    source: '',
    segment: '',
    search: '',
    created_from: '',
    created_to: ''
  })

  // Detectar qual tab está ativa pela URL
  const getActiveTab = () => {
    const path = location.pathname
    if (path.includes('/leads')) return 'lead'
    if (path.includes('/prospects')) return 'prospect'
    if (path.includes('/active')) return 'active'
    if (path.includes('/at-risk')) return 'at_risk'
    if (path.includes('/discarded')) return 'churned'
    if (path.includes('/routing')) return 'routing'
    return 'all'
  }

  const [activeTab, setActiveTab] = useState(getActiveTab())

  // Form data
  const [formData, setFormData] = useState({
    client_type: 'person',
    full_name: '',
    company_name: '',
    cpf: '',
    cnpj: '',
    email: '',
    phone: '',
    mobile: '',
    whatsapp: '',
    status: 'lead',
    source: '',
    segment: '',
    assigned_agent_id: ''
  })

  useEffect(() => {
    const tab = getActiveTab()
    setActiveTab(tab)

    // Atualizar filtro de status baseado na tab
    if (tab !== 'all' && tab !== 'routing') {
      setFilters(prev => ({ ...prev, status: tab, page: 1 }))
    } else {
      setFilters(prev => ({ ...prev, status: '', page: 1 }))
    }
  }, [location.pathname])

  useEffect(() => {
    loadClients()
    loadStats()
  }, [filters])

  const loadClients = async () => {
    try {
      setLoading(true)
      const data = await ClientsService.list(filters)
      setClients(data.clients || data)
    } catch (error) {
      console.error('Erro ao carregar clientes:', error)
      toast.error('Erro ao carregar clientes')
    } finally {
      setLoading(false)
    }
  }

  const loadStats = async () => {
    try {
      const data = await ClientsService.getStats()
      console.log('📊 Stats recebidas do backend:', data)
      console.log('📊 Stats.data:', data?.data)
      console.log('📊 Stats direto:', data)
      setStats(data)
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error)
    }
  }

  const handleCreate = () => {
    setEditingClient(null)
    setFormData({
      client_type: 'person',
      full_name: '',
      company_name: '',
      cpf: '',
      cnpj: '',
      email: '',
      phone: '',
      mobile: '',
      whatsapp: '',
      status: 'lead',
      source: '',
      segment: '',
      assigned_agent_id: ''
    })
    setShowModal(true)
  }

  const handleEdit = (client) => {
    setEditingClient(client)
    setFormData({
      client_type: client.client_type || 'person',
      full_name: client.full_name || '',
      company_name: client.company_name || '',
      cpf: client.cpf || '',
      cnpj: client.cnpj || '',
      email: client.email || '',
      phone: client.phone || '',
      mobile: client.mobile || '',
      whatsapp: client.whatsapp || '',
      status: client.status || 'lead',
      source: client.source || '',
      segment: client.segment || '',
      assigned_agent_id: client.assigned_agent_id || ''
    })
    setShowModal(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      if (editingClient) {
        await ClientsService.update(editingClient.id, formData)
        toast.success('Cliente atualizado com sucesso!')
      } else {
        await ClientsService.create(formData)
        toast.success('Cliente criado com sucesso!')
      }
      setShowModal(false)
      loadClients()
      loadStats()
    } catch (error) {
      console.error('Erro ao salvar:', error)
      toast.error(error.response?.data?.message || 'Erro ao salvar cliente')
    }
  }

  const handleDelete = (client) => {
    setConfirmDialog({
      title: 'Excluir Cliente',
      message: `Tem certeza que deseja excluir o cliente "${client.full_name}"? Esta ação não pode ser desfeita.`,
      onConfirm: async () => {
        try {
          await ClientsService.delete(client.id)
          toast.success('Cliente excluído com sucesso!')
          setConfirmDialog(null)
          loadClients()
          loadStats()
        } catch (error) {
          console.error('Erro ao excluir:', error)
          toast.error('Erro ao excluir cliente')
        }
      },
      onCancel: () => setConfirmDialog(null)
    })
  }

  const handleStatusChange = async (client, newStatus) => {
    try {
      await ClientsService.updateStatus(client.id, newStatus)
      toast.success('Status atualizado com sucesso!')
      loadClients()
      loadStats()
    } catch (error) {
      console.error('Erro ao atualizar status:', error)
      toast.error('Erro ao atualizar status')
    }
  }

  const handleViewHistory = async (client) => {
    setSelectedClient(client)
    setShowHistoryModal(true)
  }

  const getStatusBadge = (status) => {
    const statusMap = {
      lead: { label: 'Lead', color: 'bg-blue-500' },
      prospect: { label: 'Prospect', color: 'bg-purple-500' },
      negotiation: { label: 'Negociação', color: 'bg-yellow-500' },
      customer: { label: 'Cliente', color: 'bg-green-500' },
      active: { label: 'Ativo', color: 'bg-green-500' },
      at_risk: { label: 'Em Risco', color: 'bg-orange-500' },
      inactive: { label: 'Inativo', color: 'bg-gray-500' },
      churned: { label: 'Descartado', color: 'bg-red-500' }
    }
    const statusInfo = statusMap[status] || { label: status, color: 'bg-gray-500' }
    return (
      <span className={`${statusInfo.color} text-white text-xs px-2 py-1 rounded-full font-medium`}>
        {statusInfo.label}
      </span>
    )
  }

  const filteredClients = clients

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className={`text-4xl font-black mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          👥 Clientes
        </h1>
        <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
          Gerencie toda a jornada dos seus clientes
        </p>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className={`rounded-2xl p-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} shadow-xl border ${theme === 'dark' ? 'border-blue-500/30' : 'border-blue-200'}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
                  Total Clientes
                </p>
                <p className={`text-3xl font-black mt-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {stats.total || 0}
                </p>
              </div>
              <div className="text-4xl">👥</div>
            </div>
          </div>

          <div className={`rounded-2xl p-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} shadow-xl border ${theme === 'dark' ? 'border-green-500/30' : 'border-green-200'}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
                  Ativos
                </p>
                <p className={`text-3xl font-black mt-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {stats.active || 0}
                </p>
              </div>
              <div className="text-4xl">✅</div>
            </div>
          </div>

          <div className={`rounded-2xl p-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} shadow-xl border ${theme === 'dark' ? 'border-purple-500/30' : 'border-purple-200'}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
                  Leads
                </p>
                <p className={`text-3xl font-black mt-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {stats.leads || 0}
                </p>
              </div>
              <div className="text-4xl">➕</div>
            </div>
          </div>

          <div className={`rounded-2xl p-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} shadow-xl border ${theme === 'dark' ? 'border-orange-500/30' : 'border-orange-200'}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
                  Em Risco
                </p>
                <p className={`text-3xl font-black mt-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {stats.at_risk || 0}
                </p>
              </div>
              <div className="text-4xl">⚠️</div>
            </div>
          </div>
        </div>
      )}

      {/* Actions Bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="🔍 Buscar por nome, email, CPF..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })}
            className={`px-4 py-2 rounded-lg border w-96 ${theme === 'dark' ? 'bg-slate-800 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
          />
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`px-4 py-2 rounded-lg font-medium ${theme === 'dark' ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-white text-gray-900 hover:bg-gray-50'} border ${theme === 'dark' ? 'border-slate-600' : 'border-gray-300'}`}
          >
            🔧 Filtros {showFilters ? '▼' : '▶'}
          </button>
        </div>
        <button
          onClick={handleCreate}
          className="px-6 py-2 rounded-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg"
        >
          ➕ Novo Cliente
        </button>
      </div>

      {/* Filtros Avançados */}
      {showFilters && (
        <div className={`rounded-xl p-6 mb-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} shadow-xl`}>
          <h3 className={`text-lg font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Filtros Avançados
          </h3>
          <div className="grid grid-cols-4 gap-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                Tipo
              </label>
              <select
                value={filters.client_type}
                onChange={(e) => setFilters({ ...filters, client_type: e.target.value, page: 1 })}
                className={`w-full px-3 py-2 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="">Todos</option>
                <option value="person">Pessoa Física</option>
                <option value="company">Pessoa Jurídica</option>
              </select>
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                Origem
              </label>
              <input
                type="text"
                value={filters.source}
                onChange={(e) => setFilters({ ...filters, source: e.target.value, page: 1 })}
                className={`w-full px-3 py-2 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                placeholder="Ex: website, instagram"
              />
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                Segmento
              </label>
              <input
                type="text"
                value={filters.segment}
                onChange={(e) => setFilters({ ...filters, segment: e.target.value, page: 1 })}
                className={`w-full px-3 py-2 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                placeholder="Ex: premium, vip"
              />
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                Agente
              </label>
              <input
                type="number"
                value={filters.assigned_agent_id}
                onChange={(e) => setFilters({ ...filters, assigned_agent_id: e.target.value, page: 1 })}
                className={`w-full px-3 py-2 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                placeholder="ID do agente"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-4">
            <button
              onClick={() => setFilters({
                page: 1,
                limit: 20,
                status: activeTab !== 'all' ? activeTab : '',
                client_type: '',
                assigned_agent_id: '',
                source: '',
                segment: '',
                search: '',
                created_from: '',
                created_to: ''
              })}
              className={`px-4 py-2 rounded-lg font-medium ${theme === 'dark' ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-gray-200 text-gray-900 hover:bg-gray-300'}`}
            >
              🔄 Limpar Filtros
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className={`rounded-2xl overflow-hidden ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} shadow-xl`}>
        {loading ? (
          <div className="flex items-center justify-center p-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>Carregando...</p>
            </div>
          </div>
        ) : filteredClients.length === 0 ? (
          <div className="text-center p-12">
            <div className="text-6xl mb-4">📭</div>
            <p className={`text-xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Nenhum cliente encontrado
            </p>
            <p className={theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}>
              Crie seu primeiro cliente ou ajuste os filtros
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={theme === 'dark' ? 'bg-slate-900' : 'bg-gray-50'}>
                <tr>
                  <th className={`px-6 py-4 text-left text-xs font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Cliente
                  </th>
                  <th className={`px-6 py-4 text-left text-xs font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Contato
                  </th>
                  <th className={`px-6 py-4 text-left text-xs font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Status
                  </th>
                  <th className={`px-6 py-4 text-left text-xs font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Tipo
                  </th>
                  <th className={`px-6 py-4 text-left text-xs font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Origem
                  </th>
                  <th className={`px-6 py-4 text-left text-xs font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className={`divide-y ${theme === 'dark' ? 'divide-slate-700' : 'divide-gray-200'}`}>
                {filteredClients.map((client) => (
                  <tr key={client.id} className={theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-50'}>
                    <td className={`px-6 py-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      <div>
                        <div className="font-bold">{client.full_name}</div>
                        {client.company_name && (
                          <div className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
                            {client.company_name}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className={`px-6 py-4 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                      <div className="text-sm">
                        <div>{client.email}</div>
                        <div>{client.phone || client.whatsapp}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(client.status)}
                    </td>
                    <td className={`px-6 py-4 text-sm ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                      {client.client_type === 'person' ? '👤 PF' : '🏢 PJ'}
                    </td>
                    <td className={`px-6 py-4 text-sm ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                      {client.source || '-'}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => navigate(`/clients/${client.id}`)}
                          className={`px-3 py-1 rounded text-sm font-medium ${theme === 'dark' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'} text-white`}
                          title="Ver detalhes completos"
                        >
                          👁️
                        </button>
                        <button
                          onClick={() => handleViewHistory(client)}
                          className={`px-3 py-1 rounded text-sm font-medium ${theme === 'dark' ? 'bg-purple-600 hover:bg-purple-700' : 'bg-purple-500 hover:bg-purple-600'} text-white`}
                          title="Ver histórico"
                        >
                          📋
                        </button>
                        <button
                          onClick={() => handleEdit(client)}
                          className={`px-3 py-1 rounded text-sm font-medium ${theme === 'dark' ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-yellow-500 hover:bg-yellow-600'} text-white`}
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(client)}
                          className={`px-3 py-1 rounded text-sm font-medium ${theme === 'dark' ? 'bg-red-600 hover:bg-red-700' : 'bg-red-500 hover:bg-red-600'} text-white`}
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal de CRUD */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className={`w-full max-w-2xl rounded-xl ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} p-8 max-h-[90vh] overflow-y-auto`}>
            <h3 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {editingClient ? 'Editar Cliente' : 'Novo Cliente'}
            </h3>
            <form onSubmit={handleSave}>
              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Tipo de Cliente *
                  </label>
                  <select
                    required
                    value={formData.client_type}
                    onChange={(e) => setFormData({ ...formData, client_type: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="person">👤 Pessoa Física</option>
                    <option value="company">🏢 Pessoa Jurídica</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.full_name}
                      onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                      className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>

                  {formData.client_type === 'company' && (
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                        Nome da Empresa
                      </label>
                      <input
                        type="text"
                        value={formData.company_name}
                        onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                        className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                      />
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {formData.client_type === 'person' ? (
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                        CPF
                      </label>
                      <input
                        type="text"
                        value={formData.cpf}
                        onChange={(e) => setFormData({ ...formData, cpf: e.target.value })}
                        className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                        placeholder="000.000.000-00"
                      />
                    </div>
                  ) : (
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                        CNPJ
                      </label>
                      <input
                        type="text"
                        value={formData.cnpj}
                        onChange={(e) => setFormData({ ...formData, cnpj: e.target.value })}
                        className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                        placeholder="00.000.000/0000-00"
                      />
                    </div>
                  )}

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                      Telefone
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                      placeholder="(11) 3000-0000"
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                      Celular
                    </label>
                    <input
                      type="tel"
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                      placeholder="(11) 99999-9999"
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                      WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                      Status *
                    </label>
                    <select
                      required
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    >
                      <option value="lead">Lead</option>
                      <option value="prospect">Prospect</option>
                      <option value="negotiation">Negociação</option>
                      <option value="customer">Cliente</option>
                      <option value="active">Ativo</option>
                      <option value="at_risk">Em Risco</option>
                      <option value="inactive">Inativo</option>
                      <option value="churned">Descartado</option>
                    </select>
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                      Origem
                    </label>
                    <input
                      type="text"
                      value={formData.source}
                      onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                      className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                      placeholder="Ex: website"
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                      Segmento
                    </label>
                    <input
                      type="text"
                      value={formData.segment}
                      onChange={(e) => setFormData({ ...formData, segment: e.target.value })}
                      className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                      placeholder="Ex: premium"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className={`flex-1 px-6 py-3 rounded-lg font-medium ${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'}`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 rounded-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg"
                >
                  💾 Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de Histórico */}
      {showHistoryModal && selectedClient && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className={`w-full max-w-4xl rounded-xl ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} p-8 max-h-[90vh] overflow-y-auto`}>
            <div className="flex items-center justify-between mb-6">
              <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                📋 Histórico - {selectedClient.full_name}
              </h3>
              <button
                onClick={() => setShowHistoryModal(false)}
                className={`px-4 py-2 rounded-lg ${theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-100'}`}
              >
                ✖️
              </button>
            </div>
            <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <p className={theme === 'dark' ? 'text-slate-300' : 'text-gray-600'}>
                Funcionalidade de histórico será implementada em breve...
              </p>
            </div>
          </div>
        </div>
      )}

      <ToastContainer toasts={toasts} removeToast={removeToast} />
      {confirmDialog && <ConfirmDialog {...confirmDialog} />}
    </div>
  )
}

export default ClientsPage
