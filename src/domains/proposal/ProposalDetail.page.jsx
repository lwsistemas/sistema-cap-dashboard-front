import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useThemeStore } from '../../shared/stores/themeStore'
import { useToast } from '../../shared/hooks/useToast'
import ProposalService from './services/proposal.service'

const ProposalDetailPage = () => {
  const { theme } = useThemeStore()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [searchParams] = useSearchParams()
  const id = searchParams.get('id')

  const [proposal, setProposal] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) {
      showToast('ID da proposta não fornecido', 'error')
      navigate('/proposals/all')
      return
    }
    loadProposal()
  }, [id])

  const loadProposal = async () => {
    setLoading(true)
    try {
      const data = await ProposalService.getById(id)
      setProposal(data)
    } catch (error) {
      console.error('Erro ao carregar proposta:', error)
      showToast('Erro ao carregar proposta', 'error')
      navigate('/proposals/all')
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = () => {
    navigate(`/proposals/new?id=${id}`)
  }

  const handleDelete = async () => {
    if (!confirm('Tem certeza que deseja excluir esta proposta?')) return

    try {
      await ProposalService.delete(id)
      showToast('Proposta excluída com sucesso', 'success')
      navigate('/proposals/all')
    } catch (error) {
      console.error('Erro ao excluir proposta:', error)
      showToast('Erro ao excluir proposta', 'error')
    }
  }

  const handleSend = async () => {
    try {
      await ProposalService.send(id)
      showToast('Proposta enviada com sucesso', 'success')
      loadProposal()
    } catch (error) {
      console.error('Erro ao enviar proposta:', error)
      showToast('Erro ao enviar proposta', 'error')
    }
  }

  const handleAccept = async () => {
    try {
      await ProposalService.accept(id)
      showToast('Proposta marcada como aceita', 'success')
      loadProposal()
    } catch (error) {
      console.error('Erro ao aceitar proposta:', error)
      showToast('Erro ao aceitar proposta', 'error')
    }
  }

  const handleReject = async () => {
    try {
      await ProposalService.reject(id)
      showToast('Proposta marcada como rejeitada', 'success')
      loadProposal()
    } catch (error) {
      console.error('Erro ao rejeitar proposta:', error)
      showToast('Erro ao rejeitar proposta', 'error')
    }
  }

  const handleDownloadPDF = async () => {
    try {
      const blob = await ProposalService.generatePDF(id)
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `proposta-${id}.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
      showToast('PDF gerado com sucesso', 'success')
    } catch (error) {
      console.error('Erro ao gerar PDF:', error)
      showToast('Erro ao gerar PDF', 'error')
    }
  }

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

  const bgColor = theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
  const cardBg = theme === 'dark' ? 'bg-gray-800' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
  const borderColor = theme === 'dark' ? 'border-gray-600' : 'border-gray-300'

  if (loading) {
    return (
      <div className={`min-h-screen ${bgColor} ${textColor} flex items-center justify-center`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 opacity-70">Carregando proposta...</p>
        </div>
      </div>
    )
  }

  if (!proposal) return null

  return (
    <div className={`min-h-screen ${bgColor} ${textColor} p-6`}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/proposals/all')}
              className="px-3 py-2 hover:bg-gray-700 rounded transition"
            >
              ← Voltar
            </button>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold">{proposal.title}</h1>
                <span className={`${getStatusColor(proposal.status)} text-white text-sm px-3 py-1 rounded`}>
                  {getStatusLabel(proposal.status)}
                </span>
              </div>
              <p className="text-sm opacity-70 mt-1">Proposta #{proposal.id}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleDownloadPDF}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded transition"
            >
              📄 PDF
            </button>
            {proposal.status === 'draft' && (
              <button
                onClick={handleSend}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
              >
                Enviar
              </button>
            )}
            {proposal.status === 'sent' && (
              <>
                <button
                  onClick={handleAccept}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded transition"
                >
                  Aceitar
                </button>
                <button
                  onClick={handleReject}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded transition"
                >
                  Rejeitar
                </button>
              </>
            )}
            <button
              onClick={handleEdit}
              className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded transition"
            >
              Editar
            </button>
            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded transition"
            >
              Excluir
            </button>
          </div>
        </div>

        {/* Main Info */}
        <div className={`${cardBg} rounded-lg shadow p-6 mb-6`}>
          <h2 className="text-xl font-semibold mb-4">Informações</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm opacity-70">Cliente ID</p>
              <p className="font-semibold">{proposal.clientId}</p>
            </div>
            <div>
              <p className="text-sm opacity-70">Data de Criação</p>
              <p className="font-semibold">
                {proposal.createdAt
                  ? new Date(proposal.createdAt).toLocaleDateString('pt-BR')
                  : '-'}
              </p>
            </div>
            <div>
              <p className="text-sm opacity-70">Válida até</p>
              <p className="font-semibold">
                {proposal.validUntil
                  ? new Date(proposal.validUntil).toLocaleDateString('pt-BR')
                  : '-'}
              </p>
            </div>
            <div>
              <p className="text-sm opacity-70">Status</p>
              <p className="font-semibold">{getStatusLabel(proposal.status)}</p>
            </div>
          </div>
          {proposal.description && (
            <div className="mt-4">
              <p className="text-sm opacity-70">Descrição</p>
              <p className="mt-1">{proposal.description}</p>
            </div>
          )}
        </div>

        {/* Items */}
        <div className={`${cardBg} rounded-lg shadow p-6 mb-6`}>
          <h2 className="text-xl font-semibold mb-4">Itens</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={`${borderColor} border-b`}>
                <tr>
                  <th className="text-left py-2">Descrição</th>
                  <th className="text-center py-2">Qtd</th>
                  <th className="text-right py-2">Preço Unit.</th>
                  <th className="text-right py-2">Total</th>
                </tr>
              </thead>
              <tbody>
                {proposal.items?.map((item, index) => (
                  <tr key={index} className={`${borderColor} border-b`}>
                    <td className="py-3">{item.description}</td>
                    <td className="text-center py-3">{item.quantity}</td>
                    <td className="text-right py-3">R$ {item.unitPrice?.toFixed(2)}</td>
                    <td className="text-right py-3 font-semibold">
                      R$ {item.total?.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 max-w-md ml-auto space-y-2">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="font-semibold">R$ {proposal.subtotal?.toFixed(2) || '0.00'}</span>
            </div>
            {proposal.discount > 0 && (
              <div className="flex justify-between text-red-500">
                <span>Desconto:</span>
                <span>- R$ {proposal.discount?.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-xl font-bold border-t pt-2">
              <span>Total:</span>
              <span>R$ {proposal.total?.toFixed(2) || '0.00'}</span>
            </div>
          </div>
        </div>

        {/* Notes */}
        {proposal.notes && (
          <div className={`${cardBg} rounded-lg shadow p-6`}>
            <h2 className="text-xl font-semibold mb-4">Observações</h2>
            <p className="whitespace-pre-wrap">{proposal.notes}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProposalDetailPage
