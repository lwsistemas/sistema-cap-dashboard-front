import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useThemeStore } from '../../shared/stores/themeStore'
import { useToast } from '../../shared/hooks/useToast'
import ProposalService from './services/proposal.service'
import ProposalCard from './components/ProposalCard'

const ProposalDraftPage = () => {
  const { theme } = useThemeStore()
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [proposals, setProposals] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProposals()
  }, [])

  const loadProposals = async () => {
    setLoading(true)
    try {
      const data = await ProposalService.getDrafts()
      setProposals(data)
    } catch (error) {
      console.error('Erro ao carregar rascunhos:', error)
      showToast('Erro ao carregar rascunhos', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleViewDetail = (proposalId) => {
    navigate(`/proposals/detail?id=${proposalId}`)
  }

  const handleEdit = (proposalId) => {
    navigate(`/proposals/new?id=${proposalId}`)
  }

  const handleDelete = async (proposalId) => {
    if (!confirm('Tem certeza que deseja excluir este rascunho?')) return

    try {
      await ProposalService.delete(proposalId)
      showToast('Rascunho excluído com sucesso', 'success')
      loadProposals()
    } catch (error) {
      console.error('Erro ao excluir rascunho:', error)
      showToast('Erro ao excluir rascunho', 'error')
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

  return (
    <div className={`min-h-screen ${bgColor} ${textColor} p-6`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Rascunhos</h1>
            <p className="text-sm opacity-70 mt-1">
              Propostas em elaboração
            </p>
          </div>
          <button
            onClick={() => navigate('/proposals/new')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
          >
            + Nova Proposta
          </button>
        </div>

        {/* Proposals List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 opacity-70">Carregando rascunhos...</p>
          </div>
        ) : proposals.length === 0 ? (
          <div className={`${cardBg} rounded-lg shadow p-12 text-center`}>
            <p className="text-lg opacity-70">Nenhum rascunho encontrado</p>
            <button
              onClick={() => navigate('/proposals/new')}
              className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
            >
              Criar nova proposta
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

export default ProposalDraftPage
