import { useState } from 'react'
import { useThemeStore } from '../../../shared/stores/themeStore'
import { useToast } from '../../../shared/hooks/useToast'
import InteractionService from '../services/interaction.service'

const CreateInteractionModal = ({ onClose, onSuccess, types = [], channels = [] }) => {
  const { theme } = useThemeStore()
  const { showToast } = useToast()

  const [formData, setFormData] = useState({
    leadId: '',
    agentId: '',
    type: '',
    channel: '',
    content: '',
    duration: '',
    metadata: {},
  })
  const [loading, setLoading] = useState(false)

  const handleInputChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.leadId || !formData.type || !formData.channel) {
      showToast('Preencha os campos obrigatórios', 'error')
      return
    }

    setLoading(true)
    try {
      await InteractionService.create(formData)
      onSuccess()
    } catch (error) {
      console.error('Erro ao criar interação:', error)
      showToast('Erro ao criar interação', 'error')
    } finally {
      setLoading(false)
    }
  }

  const modalBg = theme === 'dark' ? 'bg-gray-800' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
  const inputBg = theme === 'dark' ? 'bg-gray-700' : 'bg-white'
  const borderColor = theme === 'dark' ? 'border-gray-600' : 'border-gray-300'

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`${modalBg} ${textColor} rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto`}>
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-600">
          <h2 className="text-2xl font-bold">Nova Interação</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-200 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Lead ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.leadId}
                onChange={(e) => handleInputChange('leadId', e.target.value)}
                className={`w-full ${inputBg} ${borderColor} border rounded px-3 py-2`}
                placeholder="ID do lead"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Agente ID
              </label>
              <input
                type="text"
                value={formData.agentId}
                onChange={(e) => handleInputChange('agentId', e.target.value)}
                className={`w-full ${inputBg} ${borderColor} border rounded px-3 py-2`}
                placeholder="ID do agente (opcional)"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Tipo <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.type}
                onChange={(e) => handleInputChange('type', e.target.value)}
                className={`w-full ${inputBg} ${borderColor} border rounded px-3 py-2`}
                required
              >
                <option value="">Selecione um tipo</option>
                {types.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Canal <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.channel}
                onChange={(e) => handleInputChange('channel', e.target.value)}
                className={`w-full ${inputBg} ${borderColor} border rounded px-3 py-2`}
                required
              >
                <option value="">Selecione um canal</option>
                {channels.map((channel) => (
                  <option key={channel.value} value={channel.value}>
                    {channel.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Duração (minutos)
              </label>
              <input
                type="number"
                value={formData.duration}
                onChange={(e) => handleInputChange('duration', e.target.value)}
                className={`w-full ${inputBg} ${borderColor} border rounded px-3 py-2`}
                placeholder="Ex: 15"
                min="0"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Conteúdo
            </label>
            <textarea
              value={formData.content}
              onChange={(e) => handleInputChange('content', e.target.value)}
              rows={6}
              className={`w-full ${inputBg} ${borderColor} border rounded px-3 py-2`}
              placeholder="Descreva a interação..."
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded transition"
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition disabled:opacity-50"
              disabled={loading}
            >
              {loading ? 'Criando...' : 'Criar Interação'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateInteractionModal
