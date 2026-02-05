import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useThemeStore } from '../../shared/stores/themeStore'
import { useToast } from '../../shared/hooks/useToast'
import ProposalService from './services/proposal.service'
import ProposalCard from './components/ProposalCard'

const ProposalAllPage = () => {
  const { theme } = useThemeStore()
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [proposals, setProposals] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    status: '',
    clientId: '',
    startDate: '',
    endDate: '',
  })

  useEffect(() => {
    loadProposals()
  }, [])

  const loadProposals = async () => {
    setLoading(true)
    try {
      const cleanFilters = Object.entries(filters).reduce((acc, [key, value]) => {
        if (value) acc[key] = value
        return acc
      }, {})

      const data = await ProposalService.list(cleanFilters)
      setProposals(data)
    } catch (error) {
      console.error('Erro ao carregar propostas:', error)
      showToast('Erro ao carregar propostas', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const handleApplyFilters = () => {
    loadProposals()
  }

  const handleClearFilters = () => {
    setFilters({
      status: '',
      clientId: '',
      startDate: '',
      endDate: '',
    })
    setTimeout(() => loadProposals(), 0)
  }

  const handleViewDetail = (proposalId) => {
    navigate(`/proposals/detail?id=${proposalId}`)
  }

  const handleEdit = (proposalId) => {
    navigate(`/proposals/new?id=${proposalId}`)
  }

  const handleDelete = async (proposalId) => {
    if (!confirm('Tem certeza que deseja excluir esta proposta?')) return

    try {
      await ProposalService.delete(proposalId)
      showToast('Proposta excluída com sucesso', 'success')
      loadProposals()
    } catch (error) {
      console.error('Erro ao excluir proposta:', error)
      showToast('Erro ao excluir proposta', 'error')
    }
  }

  const handleDuplicate = async (proposalId) => {
    try {
      const newProposal = await ProposalService.duplicate(proposalId)
      showToast('Proposta duplicada com sucesso', 'success')
      navigate(`/proposals/new?id=${newProposal.id}`)
    } catch (error) {
      console.error('Erro ao duplicar proposta:', error)
      showToast('Erro ao duplicar proposta', 'error')
    }
  }

  const bgColor = theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
  const cardBg = theme === 'dark' ? 'bg-gray-800' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
  const inputBg = theme === 'dark' ? 'bg-gray-700' : 'bg-white'
  const borderColor = theme === 'dark' ? 'border-gray-600' : 'border-gray-300'

  return (
    <div className={`min-h-screen ${bgColor} ${textColor} p-6`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Todas as Propostas</h1>
            <p className="text-sm opacity-70 mt-1">
              Gerencie todas as propostas do sistema
            </p>
          </div>
          <button
            onClick={() => navigate('/proposals/new')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
          >
            + Nova Proposta
          </button>
        </div>

        {/* Filters */}
        <div className={`${cardBg} rounded-lg shadow p-4 mb-6`}>
          <h3 className="font-semibold mb-3">Filtros</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className={`${inputBg} ${borderColor} border rounded px-3 py-2`}
            >
              <option value="">Todos os status</option>
              <option value="draft">Rascunho</option>
              <option value="sent">Enviada</option>
              <option value="accepted">Aceita</option>
              <option value="rejected">Rejeitada</option>
            </select>

            <input
              type="text"
              placeholder="ID do Cliente"
              value={filters.clientId}
              onChange={(e) => handleFilterChange('clientId', e.target.value)}
              className={`${inputBg} ${borderColor} border rounded px-3 py-2`}
            />

            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => handleFilterChange('startDate', e.target.value)}
              className={`${inputBg} ${borderColor} border rounded px-3 py-2`}
            />

            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => handleFilterChange('endDate', e.target.value)}
              className={`${inputBg} ${borderColor} border rounded px-3 py-2`}
            />
          </div>

          <div className="flex gap-2 mt-3">
            <button
              onClick={handleApplyFilters}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
            >
              Aplicar Filtros
            </button>
            <button
              onClick={handleClearFilters}
              className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded transition"
            >
              Limpar
            </button>
          </div>
        </div>

        {/* Proposals List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 opacity-70">Carregando propostas...</p>
          </div>
        ) : proposals.length === 0 ? (
          <div className={`${cardBg} rounded-lg shadow p-12 text-center`}>
            <p className="text-lg opacity-70">Nenhuma proposta encontrada</p>
            <button
              onClick={() => navigate('/proposals/new')}
              className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
            >
              Criar primeira proposta
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {proposals.map((proposal) => (
              <ProposalCard
                key={proposal.id}
                proposal={proposal}
                onView={handleViewDetail}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onDuplicate={handleDuplicate}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProposalAllPage
