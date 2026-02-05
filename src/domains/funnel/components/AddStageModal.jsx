import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'

/**
 * Modal para adicionar/editar etapa do funil
 */
const AddStageModal = ({ theme, stage = null, isEdit = false, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    duration_days: 7,
    ...stage
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (stage) {
      setFormData({
        name: stage.name || '',
        description: stage.description || '',
        duration_days: stage.duration_days || 7
      })
    }
  }, [stage])

  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório'
    }

    if (formData.duration_days && formData.duration_days < 1) {
      newErrors.duration_days = 'Duração deve ser maior que 0'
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
            {isEdit ? '✏️ Editar Etapa' : '➕ Adicionar Etapa'}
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
              Nome da Etapa *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Ex: Contato Inicial"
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
              placeholder="Descreva o que acontece nesta etapa..."
              rows={3}
              className={`w-full px-4 py-2 rounded-lg border ${
                theme === 'dark'
                  ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                  : 'bg-white border-gray-300 text-gray-800 placeholder-gray-400'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
          </div>

          {/* Duração Média */}
          <div>
            <label
              className={`block text-sm font-semibold mb-2 ${
                theme === 'dark' ? 'text-slate-300' : 'text-gray-700'
              }`}
            >
              ⏱️ Duração Média (dias)
            </label>
            <input
              type="number"
              min="1"
              value={formData.duration_days}
              onChange={(e) => setFormData({ ...formData, duration_days: parseInt(e.target.value) })}
              className={`w-full px-4 py-2 rounded-lg border ${
                errors.duration_days ? 'border-red-500' : theme === 'dark' ? 'border-slate-600' : 'border-gray-300'
              } ${
                theme === 'dark'
                  ? 'bg-slate-700 text-white'
                  : 'bg-white text-gray-800'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.duration_days && (
              <p className="text-red-500 text-sm mt-1">{errors.duration_days}</p>
            )}
            <p className={`text-xs mt-1 ${theme === 'dark' ? 'text-slate-500' : 'text-gray-500'}`}>
              Tempo médio que um lead fica nesta etapa
            </p>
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
              {isEdit ? 'Atualizar' : 'Adicionar'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}

export default AddStageModal
