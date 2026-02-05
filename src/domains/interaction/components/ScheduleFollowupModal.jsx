import { useState } from 'react'
import { createPortal } from 'react-dom'
import InteractionService from '../services/interaction.service'

const ScheduleFollowupModal = ({ client, onClose, onSuccess }) => {
  const [scheduledDate, setScheduledDate] = useState('')
  const [scheduledTime, setScheduledTime] = useState('')
  const [subject, setSubject] = useState('')
  const [description, setDescription] = useState('')
  const [followupReason, setFollowupReason] = useState('general')
  const [priority, setPriority] = useState('normal')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const reasons = [
    { value: 'general', label: '📋 Geral', color: 'bg-gray-100 border-gray-300' },
    { value: 'pending_response', label: '⏳ Aguardando Resposta', color: 'bg-yellow-100 border-yellow-300' },
    { value: 'quotation_sent', label: '💰 Proposta Enviada', color: 'bg-blue-100 border-blue-300' },
    { value: 'post_sale', label: '🎉 Pós-Venda', color: 'bg-green-100 border-green-300' },
    { value: 'renewal', label: '🔄 Renovação', color: 'bg-purple-100 border-purple-300' },
    { value: 'feedback', label: '💬 Feedback', color: 'bg-pink-100 border-pink-300' }
  ]

  const priorities = [
    { value: 'low', label: '🟢 Baixa', color: 'bg-green-100 border-green-300' },
    { value: 'normal', label: '🟡 Normal', color: 'bg-yellow-100 border-yellow-300' },
    { value: 'high', label: '🟠 Alta', color: 'bg-orange-100 border-orange-300' },
    { value: 'urgent', label: '🔴 Urgente', color: 'bg-red-100 border-red-300' }
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!scheduledDate || !scheduledTime) {
      setError('Por favor, informe data e hora')
      return
    }

    if (!subject.trim()) {
      setError('Por favor, informe o assunto do follow-up')
      return
    }

    try {
      setLoading(true)
      setError(null)

      const scheduled_at = `${scheduledDate}T${scheduledTime}:00`

      await InteractionService.scheduleFollowup({
        client_id: client.id,
        scheduled_at,
        subject: subject.trim(),
        description: description.trim(),
        followup_reason: followupReason,
        priority
      })

      console.log('✅ Follow-up agendado com sucesso')
      onSuccess()
      onClose()
    } catch (err) {
      console.error('❌ Erro ao agendar follow-up:', err)
      setError(err.response?.data?.message || 'Erro ao agendar follow-up')
    } finally {
      setLoading(false)
    }
  }

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto animate-scaleIn">
        {/* Header */}
        <div className="bg-gradient-to-r from-pink-500 to-rose-600 text-white p-6 rounded-t-2xl sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span>⏰</span>
              <span>Agendar Follow-up</span>
            </h2>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 px-3 py-1 rounded-lg transition-all"
            >
              ✕
            </button>
          </div>
          <p className="text-pink-100 mt-2 text-sm">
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

          {/* Data e Hora */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Data *
              </label>
              <input
                type="date"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                disabled={loading}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Hora *
              </label>
              <input
                type="time"
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                disabled={loading}
              />
            </div>
          </div>

          {/* Assunto */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Assunto *
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Ex: Verificar interesse na proposta"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
              disabled={loading}
            />
          </div>

          {/* Motivo */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Motivo do Follow-up
            </label>
            <div className="grid grid-cols-2 gap-2">
              {reasons.map((reason) => (
                <button
                  key={reason.value}
                  type="button"
                  onClick={() => setFollowupReason(reason.value)}
                  className={`border-2 rounded-lg p-3 text-left transition-all ${
                    followupReason === reason.value
                      ? `${reason.color} scale-105 shadow-md`
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  }`}
                  disabled={loading}
                >
                  <span className="font-semibold text-sm">{reason.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Prioridade */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Prioridade
            </label>
            <div className="grid grid-cols-4 gap-2">
              {priorities.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setPriority(p.value)}
                  className={`border-2 rounded-lg p-3 text-center transition-all ${
                    priority === p.value
                      ? `${p.color} scale-105 shadow-md`
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  }`}
                  disabled={loading}
                >
                  <span className="font-semibold text-xs">{p.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Descrição */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Observações
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Adicione informações relevantes para o follow-up..."
              rows={4}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none"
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
              className="flex-1 bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {loading ? 'Agendando...' : 'Agendar Follow-up'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}

export default ScheduleFollowupModal
