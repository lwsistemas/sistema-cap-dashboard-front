import { useState } from 'react'
import { createPortal } from 'react-dom'
import InteractionsService from '../services/interactions.service'

const AddNoteModal = ({ client, onClose, onSuccess }) => {
  const [content, setContent] = useState('')
  const [isImportant, setIsImportant] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!content.trim()) {
      setError('Por favor, escreva uma nota')
      return
    }

    try {
      setLoading(true)
      setError(null)

      await InteractionsService.addNote(client.id, {
        content: content.trim(),
        is_important: isImportant
      })

      console.log('✅ Nota adicionada com sucesso')
      onSuccess()
      onClose()
    } catch (err) {
      console.error('❌ Erro ao adicionar nota:', err)
      setError(err.response?.data?.message || 'Erro ao adicionar nota')
    } finally {
      setLoading(false)
    }
  }

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 animate-scaleIn">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span>📝</span>
              <span>Adicionar Nota</span>
            </h2>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 px-3 py-1 rounded-lg transition-all"
            >
              ✕
            </button>
          </div>
          <p className="text-blue-100 mt-2 text-sm">
            Cliente: <strong>{client.full_name}</strong>
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          {/* Textarea */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nota
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Escreva sua nota aqui..."
              rows={6}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              disabled={loading}
            />
            <p className="text-xs text-gray-500 mt-1">
              {content.length} caracteres
            </p>
          </div>

          {/* Important Checkbox */}
          <div className="mb-6">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={isImportant}
                onChange={(e) => setIsImportant(e.target.checked)}
                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                disabled={loading}
              />
              <span className="text-sm font-semibold text-gray-700">
                ⭐ Marcar como importante
              </span>
            </label>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold transition-all"
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {loading ? 'Salvando...' : 'Adicionar Nota'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}

export default AddNoteModal
