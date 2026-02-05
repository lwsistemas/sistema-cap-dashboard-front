import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useThemeStore } from '../../shared/stores/themeStore'
import { useToast } from '../../shared/hooks/useToast'
import InteractionService from './services/interaction.service'

const InteractionDetailPage = () => {
  const { theme } = useThemeStore()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [searchParams] = useSearchParams()
  const id = searchParams.get('id')

  const [interaction, setInteraction] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({})

  useEffect(() => {
    if (!id) {
      showToast('ID da interação não fornecido', 'error')
      navigate('/interactions/all')
      return
    }
    loadInteraction()
  }, [id])

  const loadInteraction = async () => {
    setLoading(true)
    try {
      const data = await InteractionService.getById(id)
      setInteraction(data)
      setFormData(data)
    } catch (error) {
      console.error('Erro ao carregar interação:', error)
      showToast('Erro ao carregar interação', 'error')
      navigate('/interactions/all')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }))
  }

  const handleSave = async () => {
    try {
      await InteractionService.update(id, formData)
      showToast('Interação atualizada com sucesso', 'success')
      setIsEditing(false)
      loadInteraction()
    } catch (error) {
      console.error('Erro ao atualizar interação:', error)
      showToast('Erro ao atualizar interação', 'error')
    }
  }

  const handleDelete = async () => {
    if (!confirm('Tem certeza que deseja excluir esta interação?')) return

    try {
      await InteractionService.delete(id)
      showToast('Interação excluída com sucesso', 'success')
      navigate('/interactions/all')
    } catch (error) {
      console.error('Erro ao excluir interação:', error)
      showToast('Erro ao excluir interação', 'error')
    }
  }

  const bgColor = theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
  const cardBg = theme === 'dark' ? 'bg-gray-800' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
  const inputBg = theme === 'dark' ? 'bg-gray-700' : 'bg-white'
  const borderColor = theme === 'dark' ? 'border-gray-600' : 'border-gray-300'

  if (loading) {
    return (
      <div className={`min-h-screen ${bgColor} ${textColor} flex items-center justify-center`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 opacity-70">Carregando interação...</p>
        </div>
      </div>
    )
  }

  if (!interaction) return null

  return (
    <div className={`min-h-screen ${bgColor} ${textColor} p-6`}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/interactions/all')}
              className="px-3 py-2 hover:bg-gray-700 rounded transition"
            >
              ← Voltar
            </button>
            <div>
              <h1 className="text-3xl font-bold">Detalhes da Interação</h1>
              <p className="text-sm opacity-70 mt-1">ID: {interaction.id}</p>
            </div>
          </div>
          <div className="flex gap-2">
            {!isEditing ? (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
                >
                  Editar
                </button>
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded transition"
                >
                  Excluir
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded transition"
                >
                  Salvar
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false)
                    setFormData(interaction)
                  }}
                  className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded transition"
                >
                  Cancelar
                </button>
              </>
            )}
          </div>
        </div>

        {/* Main Info Card */}
        <div className={`${cardBg} rounded-lg shadow p-6 mb-6`}>
          <h2 className="text-xl font-semibold mb-4">Informações Principais</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium opacity-70 mb-1">
                Tipo
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.type || ''}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className={`w-full ${inputBg} ${borderColor} border rounded px-3 py-2`}
                />
              ) : (
                <p className="text-lg">{interaction.type || '-'}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium opacity-70 mb-1">
                Canal
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.channel || ''}
                  onChange={(e) => handleInputChange('channel', e.target.value)}
                  className={`w-full ${inputBg} ${borderColor} border rounded px-3 py-2`}
                />
              ) : (
                <p className="text-lg">{interaction.channel || '-'}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium opacity-70 mb-1">
                Lead ID
              </label>
              <p className="text-lg">{interaction.leadId || '-'}</p>
            </div>

            <div>
              <label className="block text-sm font-medium opacity-70 mb-1">
                Agente ID
              </label>
              <p className="text-lg">{interaction.agentId || '-'}</p>
            </div>

            <div>
              <label className="block text-sm font-medium opacity-70 mb-1">
                Data/Hora
              </label>
              <p className="text-lg">
                {interaction.createdAt
                  ? new Date(interaction.createdAt).toLocaleString('pt-BR')
                  : '-'}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium opacity-70 mb-1">
                Duração
              </label>
              <p className="text-lg">{interaction.duration || '-'}</p>
            </div>
          </div>
        </div>

        {/* Content Card */}
        <div className={`${cardBg} rounded-lg shadow p-6 mb-6`}>
          <h2 className="text-xl font-semibold mb-4">Conteúdo</h2>
          {isEditing ? (
            <textarea
              value={formData.content || ''}
              onChange={(e) => handleInputChange('content', e.target.value)}
              rows={8}
              className={`w-full ${inputBg} ${borderColor} border rounded px-3 py-2`}
            />
          ) : (
            <p className="whitespace-pre-wrap">{interaction.content || 'Sem conteúdo'}</p>
          )}
        </div>

        {/* Metadata Card */}
        {interaction.metadata && Object.keys(interaction.metadata).length > 0 && (
          <div className={`${cardBg} rounded-lg shadow p-6`}>
            <h2 className="text-xl font-semibold mb-4">Metadados</h2>
            <pre className={`${inputBg} rounded p-4 overflow-x-auto text-sm`}>
              {JSON.stringify(interaction.metadata, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}

export default InteractionDetailPage
