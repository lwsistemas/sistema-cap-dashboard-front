import { useState, useEffect } from 'react'
import { useThemeStore } from '../../shared/stores/themeStore'
import AgentsService from './agents.service'
import { useToast } from '../../shared/hooks/useToast'
import ToastContainer from '../../shared/components/Notification/ToastContainer'
import ConfirmDialog from '../../shared/components/Notification/ConfirmDialog'

const AgentsPage = () => {
  const theme = useThemeStore((state) => state.theme)
  const { toast, toasts, removeToast } = useToast()
  const [agents, setAgents] = useState([])
  const [teams, setTeams] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingAgent, setEditingAgent] = useState(null)
  const [confirmDialog, setConfirmDialog] = useState(null)
  const [formData, setFormData] = useState({
    agent_code: '',
    department: '',
    position: '',
    commission_rate: '',
    team_id: '',
    status: 'active',
    user: {
      full_name: '',
      email: '',
      phone: '',
      cpf: ''
    }
  })

  // Carregar agentes
  const loadAgents = async () => {
    try {
      setLoading(true)
      const data = await AgentsService.list()
      setAgents(data)
    } catch (error) {
      console.error('Erro ao carregar agentes:', error)
    } finally {
      setLoading(false)
    }
  }

  // Carregar times para dropdown
  const loadTeams = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/v1/helpers/teams/dropdown', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        }
      })
      const result = await response.json()
      setTeams(result.data || [])
    } catch (error) {
      console.error('Erro ao carregar times:', error)
    }
  }

  useEffect(() => {
    loadAgents()
    loadTeams()
  }, [])

  // Filtrar agentes
  const filteredAgents = agents.filter(agent =>
    agent.user?.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    agent.user?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    agent.agent_code?.includes(searchTerm)
  )

  // Abrir modal para criar
  const handleCreate = () => {
    setEditingAgent(null)
    setFormData({
      agent_code: '',
      department: '',
      position: '',
      commission_rate: '',
      team_id: '',
      status: 'active',
      user: {
        full_name: '',
        email: '',
        phone: '',
        cpf: ''
      }
    })
    setShowModal(true)
  }

  // Abrir modal para editar
  const handleEdit = (agent) => {
    setEditingAgent(agent)
    setFormData({
      agent_code: agent.agent_code || '',
      department: agent.department || '',
      position: agent.position || '',
      commission_rate: agent.commission_rate || '',
      team_id: agent.team_id || '',
      status: agent.status || 'active',
      user: {
        full_name: agent.user?.full_name || '',
        email: agent.user?.email || '',
        phone: agent.user?.phone || '',
        cpf: agent.user?.cpf || ''
      }
    })
    setShowModal(true)
  }

  // Salvar (criar ou atualizar)
  const handleSave = async (e) => {
    e.preventDefault()
    try {
      if (editingAgent) {
        await AgentsService.update(editingAgent.id, formData)
        toast.success('Agente atualizado com sucesso!')
      } else {
        await AgentsService.create(formData)
        toast.success('Agente criado com sucesso!')
      }
      setShowModal(false)
      loadAgents()
    } catch (error) {
      console.error('Erro ao salvar agente:', error)
      toast.error('Erro ao salvar agente. Verifique os dados e tente novamente.')
    }
  }

  // Deletar
  const handleDelete = (agent) => {
    setConfirmDialog({
      title: 'Excluir Agente',
      message: `Tem certeza que deseja excluir o agente "${agent.user?.full_name || agent.agent_code}"?`,
      onConfirm: async () => {
        try {
          await AgentsService.delete(agent.id)
          toast.success('Agente excluído com sucesso!')
          loadAgents()
        } catch (error) {
          console.error('Erro ao deletar agente:', error)
          toast.error('Erro ao excluir agente.')
        } finally {
          setConfirmDialog(null)
        }
      },
      onCancel: () => setConfirmDialog(null)
    })
  }

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className={`text-4xl font-bold tracking-tight ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          Agentes
        </h1>
        <p className={`mt-2 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
          Gestão de agentes de captação
        </p>
      </div>

      {/* Actions Bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar agentes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`
                w-80 pl-10 pr-4 py-2.5 rounded-lg border transition-all duration-200
                ${theme === 'dark'
                  ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-400 focus:border-blue-500'
                  : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-500'
                }
                focus:outline-none focus:ring-2 focus:ring-blue-500/20
              `}
            />
            <svg
              className={`absolute left-3 top-3 w-5 h-5 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-400'}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Add Button */}
        <button
          onClick={handleCreate}
          className="
            px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg
            hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300
            flex items-center gap-2
          "
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Novo Agente
        </button>
      </div>

      {/* Content Card */}
      <div className={`
        rounded-xl border overflow-hidden
        ${theme === 'dark'
          ? 'bg-slate-900/50 border-slate-700'
          : 'bg-white border-gray-200 shadow-sm'
        }
      `}>
        <div className={`px-6 py-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
          <h2 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Lista de Agentes
          </h2>
        </div>

        <div className="p-6">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className={`mt-4 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>Carregando...</p>
            </div>
          ) : filteredAgents.length === 0 ? (
            <div className={`text-center py-12 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>
              <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <p className="text-lg font-medium mb-2">Nenhum agente cadastrado</p>
              <p className="text-sm">Clique em "Novo Agente" para começar</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
                    <th className={`text-left py-3 px-4 font-semibold ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>Código</th>
                    <th className={`text-left py-3 px-4 font-semibold ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>Nome</th>
                    <th className={`text-left py-3 px-4 font-semibold ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>Email</th>
                    <th className={`text-left py-3 px-4 font-semibold ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>Cargo</th>
                    <th className={`text-left py-3 px-4 font-semibold ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>Time</th>
                    <th className={`text-left py-3 px-4 font-semibold ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>Status</th>
                    <th className={`text-right py-3 px-4 font-semibold ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAgents.map((agent) => (
                    <tr key={agent.id} className={`border-b ${theme === 'dark' ? 'border-slate-700 hover:bg-slate-800/50' : 'border-gray-100 hover:bg-gray-50'} transition-colors`}>
                      <td className={`py-3 px-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{agent.agent_code}</td>
                      <td className={`py-3 px-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{agent.user?.full_name || '-'}</td>
                      <td className={`py-3 px-4 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>{agent.user?.email || '-'}</td>
                      <td className={`py-3 px-4 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>{agent.position || '-'}</td>
                      <td className={`py-3 px-4 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>{agent.team?.name || 'Sem time'}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          agent.status === 'active'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                            : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400'
                        }`}>
                          {agent.status === 'active' ? 'Ativo' : 'Inativo'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => handleEdit(agent)}
                          className={`px-3 py-1 rounded mr-2 ${theme === 'dark' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'} text-white text-sm`}
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDelete(agent)}
                          className={`px-3 py-1 rounded ${theme === 'dark' ? 'bg-red-600 hover:bg-red-700' : 'bg-red-500 hover:bg-red-600'} text-white text-sm`}
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className={`w-full max-w-md rounded-xl ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} p-6`}>
            <h3 className={`text-xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {editingAgent ? 'Editar Agente' : 'Novo Agente'}
            </h3>
            <form onSubmit={handleSave}>
              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Nome *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.user.full_name}
                    onChange={(e) => setFormData({ ...formData, user: { ...formData.user, full_name: e.target.value } })}
                    className={`w-full px-3 py-2 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.user.email}
                    onChange={(e) => setFormData({ ...formData, user: { ...formData.user, email: e.target.value } })}
                    className={`w-full px-3 py-2 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Telefone
                  </label>
                  <input
                    type="tel"
                    value={formData.user.phone}
                    onChange={(e) => setFormData({ ...formData, user: { ...formData.user, phone: e.target.value } })}
                    className={`w-full px-3 py-2 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    CPF
                  </label>
                  <input
                    type="text"
                    value={formData.user.cpf || ''}
                    onChange={(e) => setFormData({ ...formData, user: { ...formData.user, cpf: e.target.value } })}
                    className={`w-full px-3 py-2 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Código do Agente *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.agent_code}
                    onChange={(e) => setFormData({ ...formData, agent_code: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Cargo
                  </label>
                  <input
                    type="text"
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Time
                  </label>
                  <select
                    value={formData.team_id}
                    onChange={(e) => setFormData({ ...formData, team_id: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="">Sem time</option>
                    {teams.map(team => (
                      <option key={team.id} value={team.id}>{team.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Status *
                  </label>
                  <select
                    required
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  >
                    <option value="active">Ativo</option>
                    <option value="inactive">Inativo</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className={`flex-1 px-4 py-2 rounded-lg ${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'}`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Container */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* Confirm Dialog */}
      {confirmDialog && <ConfirmDialog {...confirmDialog} />}
    </div>
  )
}

export default AgentsPage
