import { useState } from 'react'
import { createPortal } from 'react-dom'
import InteractionService from '../services/interaction.service'

const ScheduleMeetingModal = ({ client, onClose, onSuccess }) => {
  const [scheduledDate, setScheduledDate] = useState('')
  const [scheduledTime, setScheduledTime] = useState('')
  const [subject, setSubject] = useState('')
  const [description, setDescription] = useState('')
  const [duration, setDuration] = useState('60')
  const [meetingType, setMeetingType] = useState('video')
  const [meetingLink, setMeetingLink] = useState('')
  const [location, setLocation] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const meetingTypes = [
    { value: 'video', label: '🎥 Videoconferência', color: 'bg-blue-100 border-blue-300' },
    { value: 'phone', label: '📞 Telefone', color: 'bg-green-100 border-green-300' },
    { value: 'in_person', label: '👤 Presencial', color: 'bg-purple-100 border-purple-300' }
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!scheduledDate || !scheduledTime) {
      setError('Por favor, informe data e hora')
      return
    }

    if (!subject.trim()) {
      setError('Por favor, informe o assunto da reunião')
      return
    }

    try {
      setLoading(true)
      setError(null)

      const scheduled_at = `${scheduledDate}T${scheduledTime}:00`

      await InteractionService.scheduleMeeting({
        client_id: client.id,
        scheduled_at,
        subject: subject.trim(),
        description: description.trim(),
        duration_minutes: parseInt(duration),
        meeting_type: meetingType,
        meeting_link: meetingLink.trim() || null,
        location: location.trim() || null
      })

      console.log('✅ Reunião agendada com sucesso')
      onSuccess()
      onClose()
    } catch (err) {
      console.error('❌ Erro ao agendar reunião:', err)
      setError(err.response?.data?.message || 'Erro ao agendar reunião')
    } finally {
      setLoading(false)
    }
  }

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto animate-scaleIn">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-6 rounded-t-2xl sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span>🤝</span>
              <span>Agendar Reunião</span>
            </h2>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 px-3 py-1 rounded-lg transition-all"
            >
              ✕
            </button>
          </div>
          <p className="text-indigo-100 mt-2 text-sm">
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
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
              placeholder="Ex: Apresentação do produto"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              disabled={loading}
            />
          </div>

          {/* Tipo de Reunião */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Tipo de Reunião
            </label>
            <div className="grid grid-cols-3 gap-2">
              {meetingTypes.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setMeetingType(type.value)}
                  className={`border-2 rounded-lg p-3 text-center transition-all ${
                    meetingType === type.value
                      ? `${type.color} scale-105 shadow-md`
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  }`}
                  disabled={loading}
                >
                  <span className="font-semibold text-sm">{type.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Link ou Local */}
          {meetingType === 'video' && (
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Link da Reunião
              </label>
              <input
                type="url"
                value={meetingLink}
                onChange={(e) => setMeetingLink(e.target.value)}
                placeholder="https://meet.google.com/xxx-xxxx-xxx"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                disabled={loading}
              />
            </div>
          )}

          {meetingType === 'in_person' && (
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Local
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ex: Escritório - Sala de Reunião 2"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                disabled={loading}
              />
            </div>
          )}

          {/* Duração */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Duração (minutos)
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              disabled={loading}
            >
              <option value="15">15 minutos</option>
              <option value="30">30 minutos</option>
              <option value="45">45 minutos</option>
              <option value="60">1 hora</option>
              <option value="90">1h 30min</option>
              <option value="120">2 horas</option>
            </select>
          </div>

          {/* Descrição */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Descrição/Pauta
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descreva os tópicos que serão abordados na reunião..."
              rows={4}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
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
              className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {loading ? 'Agendando...' : 'Agendar Reunião'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}

export default ScheduleMeetingModal
