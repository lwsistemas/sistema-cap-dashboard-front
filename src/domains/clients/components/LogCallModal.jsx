import { useState } from 'react'
import { createPortal } from 'react-dom'
import InteractionsService from '../services/interactions.service'

const LogCallModal = ({ client, onClose, onSuccess }) => {
  const [duration, setDuration] = useState('')
  const [outcome, setOutcome] = useState('answered')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Resultados possíveis
  const outcomes = [
    { value: 'answered', label: '✅ Atendido', color: 'bg-green-100 border-green-300' },
    { value: 'no_answer', label: '📵 Não atendeu', color: 'bg-yellow-100 border-yellow-300' },
    { value: 'busy', label: '⏳ Ocupado', color: 'bg-orange-100 border-orange-300' },
    { value: 'voicemail', label: '📞 Caixa postal', color: 'bg-blue-100 border-blue-300' },
    { value: 'wrong_number', label: '❌ Número errado', color: 'bg-red-100 border-red-300' }
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!duration.trim()) {
      setError('Por favor, informe a duração da ligação')
      return
    }

    try {
      setLoading(true)
      setError(null)

      await InteractionsService.logCall(client.id, {
        duration: duration.trim(),
        outcome,
        notes: notes.trim()
      })

      console.log('✅ Ligação registrada com sucesso')
      onSuccess()
      onClose()
    } catch (err) {
      console.error('❌ Erro ao registrar ligação:', err)
      setError(err.response?.data?.message || 'Erro ao registrar ligação')
    } finally {
      setLoading(false)
    }
  }

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 animate-scaleIn">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span>📞</span>
              <span>Registrar Ligação</span>
            </h2>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 px-3 py-1 rounded-lg transition-all"
            >
              ✕
            </button>
          </div>
          <p className="text-green-100 mt-2 text-sm">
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

          {/* Duration */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Duração *
            </label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="Ex: 5 minutos, 2:30, 1h"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              disabled={loading}
            />
          </div>

          {/* Outcome */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Resultado
            </label>
            <div className="grid grid-cols-1 gap-2">
              {outcomes.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setOutcome(opt.value)}
                  className={`border-2 rounded-lg p-3 text-left transition-all ${
                    outcome === opt.value
                      ? `${opt.color} scale-105 shadow-md`
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  }`}
                  disabled={loading}
                >
                  <span className="font-semibold text-sm">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Notas (opcional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Observações sobre a ligação..."
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
              disabled={loading}
            />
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
              className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {loading ? 'Salvando...' : 'Registrar Ligação'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}

export default LogCallModal
