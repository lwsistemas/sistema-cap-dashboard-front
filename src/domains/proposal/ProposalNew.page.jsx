import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useThemeStore } from '../../shared/stores/themeStore'
import { useToast } from '../../shared/hooks/useToast'
import ProposalService from './services/proposal.service'
import SelectClientModal from './components/SelectClientModal'

const ProposalNewPage = () => {
  const { theme } = useThemeStore()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [searchParams] = useSearchParams()
  const id = searchParams.get('id')

  const [loading, setLoading] = useState(false)
  const [isClientModalOpen, setIsClientModalOpen] = useState(false)
  const [selectedClient, setSelectedClient] = useState(null)
  const [formData, setFormData] = useState({
    clientId: '',
    title: '',
    description: '',
    items: [{ description: '', quantity: 1, unitPrice: 0, total: 0 }],
    subtotal: 0,
    discount: 0,
    total: 0,
    validUntil: '',
    notes: '',
    status: 'draft',
  })

  useEffect(() => {
    if (id) {
      loadProposal()
    }
  }, [id])

  const loadProposal = async () => {
    setLoading(true)
    try {
      const data = await ProposalService.getById(id)
      setFormData(data)
    } catch (error) {
      console.error('Erro ao carregar proposta:', error)
      showToast('Erro ao carregar proposta', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }))
  }

  const handleClientSelect = (client) => {
    setSelectedClient(client)
    setFormData(prev => ({ ...prev, clientId: client.id }))
  }

  const handleItemChange = (index, key, value) => {
    const newItems = [...formData.items]
    newItems[index][key] = value

    // Calcular total do item
    if (key === 'quantity' || key === 'unitPrice') {
      newItems[index].total = newItems[index].quantity * newItems[index].unitPrice
    }

    setFormData(prev => ({ ...prev, items: newItems }))
    calculateTotals(newItems)
  }

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { description: '', quantity: 1, unitPrice: 0, total: 0 }],
    }))
  }

  const removeItem = (index) => {
    const newItems = formData.items.filter((_, i) => i !== index)
    setFormData(prev => ({ ...prev, items: newItems }))
    calculateTotals(newItems)
  }

  const calculateTotals = (items) => {
    const subtotal = items.reduce((sum, item) => sum + item.total, 0)
    const total = subtotal - (formData.discount || 0)
    setFormData(prev => ({ ...prev, subtotal, total }))
  }

  const handleSaveDraft = async () => {
    if (!formData.clientId || !formData.title) {
      showToast('Preencha os campos obrigatórios', 'error')
      return
    }

    setLoading(true)
    try {
      const dataToSave = { ...formData, status: 'draft' }
      if (id) {
        await ProposalService.update(id, dataToSave)
        showToast('Rascunho atualizado com sucesso', 'success')
      } else {
        await ProposalService.create(dataToSave)
        showToast('Rascunho salvo com sucesso', 'success')
      }
      navigate('/proposals/draft')
    } catch (error) {
      console.error('Erro ao salvar rascunho:', error)
      showToast('Erro ao salvar rascunho', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleSendProposal = async () => {
    if (!formData.clientId || !formData.title || formData.items.length === 0) {
      showToast('Preencha todos os campos obrigatórios', 'error')
      return
    }

    setLoading(true)
    try {
      let proposalId = id
      if (!id) {
        const created = await ProposalService.create({ ...formData, status: 'draft' })
        proposalId = created.id
      }
      await ProposalService.send(proposalId)
      showToast('Proposta enviada com sucesso', 'success')
      navigate('/proposals/sent')
    } catch (error) {
      console.error('Erro ao enviar proposta:', error)
      showToast('Erro ao enviar proposta', 'error')
    } finally {
      setLoading(false)
    }
  }

  const bgColor = theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
  const cardBg = theme === 'dark' ? 'bg-gray-800' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
  const inputBg = theme === 'dark' ? 'bg-gray-700' : 'bg-white'
  const borderColor = theme === 'dark' ? 'border-gray-600' : 'border-gray-300'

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
              <h1 className="text-3xl font-bold">
                {id ? 'Editar Proposta' : 'Nova Proposta'}
              </h1>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className={`${cardBg} rounded-lg shadow p-6 space-y-6`}>
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Cliente <span className="text-red-500">*</span>
              </label>
              <div
                onClick={() => setIsClientModalOpen(true)}
                className={`w-full ${inputBg} ${borderColor} border rounded px-3 py-2 cursor-pointer hover:border-blue-500 transition min-h-[42px] flex items-center`}
              >
                {selectedClient ? (
                  <div className="flex items-center justify-between w-full">
                    <div className="flex-1">
                      <p className="font-semibold">
                        {selectedClient.full_name || selectedClient.company_name}
                      </p>
                      <p className="text-xs opacity-70">{selectedClient.email}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedClient(null)
                        setFormData(prev => ({ ...prev, clientId: '' }))
                      }}
                      className="text-red-500 hover:text-red-700 ml-2"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <span className="opacity-50">Clique para selecionar um cliente</span>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Válida até
              </label>
              <input
                type="date"
                value={formData.validUntil}
                onChange={(e) => handleInputChange('validUntil', e.target.value)}
                className={`w-full ${inputBg} ${borderColor} border rounded px-3 py-2`}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">
                Título <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                className={`w-full ${inputBg} ${borderColor} border rounded px-3 py-2`}
                placeholder="Ex: Proposta de Desenvolvimento Web"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">
                Descrição
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={3}
                className={`w-full ${inputBg} ${borderColor} border rounded px-3 py-2`}
                placeholder="Descreva a proposta..."
              />
            </div>
          </div>

          {/* Items */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold">Itens da Proposta</h3>
              <button
                onClick={addItem}
                className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm transition"
              >
                + Adicionar Item
              </button>
            </div>

            <div className="space-y-3">
              {formData.items.map((item, index) => (
                <div key={index} className={`${borderColor} border rounded p-3 grid grid-cols-12 gap-3`}>
                  <div className="col-span-5">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                      className={`w-full ${inputBg} ${borderColor} border rounded px-3 py-2 text-sm`}
                      placeholder="Descrição do item"
                    />
                  </div>
                  <div className="col-span-2">
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleItemChange(index, 'quantity', Number(e.target.value))}
                      className={`w-full ${inputBg} ${borderColor} border rounded px-3 py-2 text-sm`}
                      placeholder="Qtd"
                      min="1"
                    />
                  </div>
                  <div className="col-span-2">
                    <input
                      type="number"
                      value={item.unitPrice}
                      onChange={(e) => handleItemChange(index, 'unitPrice', Number(e.target.value))}
                      className={`w-full ${inputBg} ${borderColor} border rounded px-3 py-2 text-sm`}
                      placeholder="Preço"
                      min="0"
                      step="0.01"
                    />
                  </div>
                  <div className="col-span-2">
                    <input
                      type="text"
                      value={`R$ ${item.total.toFixed(2)}`}
                      readOnly
                      className={`w-full ${inputBg} ${borderColor} border rounded px-3 py-2 text-sm bg-opacity-50`}
                    />
                  </div>
                  <div className="col-span-1 flex items-center">
                    <button
                      onClick={() => removeItem(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Totals */}
          <div className="border-t pt-4">
            <div className="max-w-md ml-auto space-y-2">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-semibold">R$ {formData.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Desconto:</span>
                <input
                  type="number"
                  value={formData.discount}
                  onChange={(e) => {
                    const discount = Number(e.target.value)
                    handleInputChange('discount', discount)
                    setFormData(prev => ({ ...prev, total: prev.subtotal - discount }))
                  }}
                  className={`w-32 ${inputBg} ${borderColor} border rounded px-3 py-1 text-right`}
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="flex justify-between text-lg font-bold border-t pt-2">
                <span>Total:</span>
                <span>R$ {formData.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Observações
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              rows={3}
              className={`w-full ${inputBg} ${borderColor} border rounded px-3 py-2`}
              placeholder="Observações adicionais..."
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              onClick={() => navigate('/proposals/all')}
              className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded transition"
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              onClick={handleSaveDraft}
              className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded transition disabled:opacity-50"
              disabled={loading}
            >
              {loading ? 'Salvando...' : 'Salvar Rascunho'}
            </button>
            <button
              onClick={handleSendProposal}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded transition disabled:opacity-50"
              disabled={loading}
            >
              {loading ? 'Enviando...' : 'Enviar Proposta'}
            </button>
          </div>
        </div>
      </div>

      {/* Client Selection Modal */}
      {isClientModalOpen && (
        <SelectClientModal
          onClose={() => setIsClientModalOpen(false)}
          onSelect={handleClientSelect}
          selectedClientId={formData.clientId}
        />
      )}
    </div>
  )
}

export default ProposalNewPage
