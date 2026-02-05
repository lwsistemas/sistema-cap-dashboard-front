import { useState } from 'react'
import { createPortal } from 'react-dom'

/**
 * Modal para criar novo funil
 */
const CreateFunnelModal = ({ theme, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    is_active: true
  })

  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validate()) return

    onSubmit(formData)
  }

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-50 animate-fadeIn">
      <div
        className={`max-w-lg w-full mx-4 rounded-lg shadow-2xl p-6 animate-scaleIn ${
          theme === 'dark' ? 'bg-slate-800' : 'bg-white'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
            🎯 Criar Novo Funil
          </h2>
          <button
            onClick={onClose}
            className={`text-2xl transition-colors ${
              theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-gray-400 hover:text-gray-800'
            }`}
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Nome */}
          <div>
            <label
              className={`block text-sm font-semibold mb-2 ${
                theme === 'dark' ? 'text-slate-300' : 'text-gray-700'
              }`}
            >
              Nome do Funil *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Ex: Funil de Vendas Principal"
              className={`w-full px-4 py-2 rounded-lg border ${
                errors.name ? 'border-red-500' : theme === 'dark' ? 'border-slate-600' : 'border-gray-300'
              } ${
                theme === 'dark'
                  ? 'bg-slate-700 text-white placeholder-slate-400'
                  : 'bg-white text-gray-800 placeholder-gray-400'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* Descrição */}
          <div>
            <label
              className={`block text-sm font-semibold mb-2 ${
                theme === 'dark' ? 'text-slate-300' : 'text-gray-700'
              }`}
            >
              Descrição (opcional)
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Descreva o objetivo deste funil..."
              rows={3}
              className={`w-full px-4 py-2 rounded-lg border ${
                theme === 'dark'
                  ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                  : 'bg-white border-gray-300 text-gray-800 placeholder-gray-400'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
          </div>

          {/* Status Ativo */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="is_active"
              checked={formData.is_active}
              onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
              className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label
              htmlFor="is_active"
              className={`text-sm font-medium ${
                theme === 'dark' ? 'text-slate-300' : 'text-gray-700'
              }`}
            >
              ✅ Ativar funil imediatamente
            </label>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-colors ${
                theme === 'dark'
                  ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white py-2 px-4 rounded-lg font-semibold transition-all transform hover:scale-105"
            >
              Criar Funil
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}

export default CreateFunnelModal
