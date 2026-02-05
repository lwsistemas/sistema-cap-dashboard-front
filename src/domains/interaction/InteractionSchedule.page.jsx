import { useState, useEffect } from 'react'
import { useThemeStore } from '../../shared/stores/themeStore'
import { useToast } from '../../shared/hooks/useToast'
import InteractionService from './services/interaction.service'

const InteractionSchedulePage = () => {
  const { theme } = useThemeStore()
  const { showToast } = useToast()

  const [schedule, setSchedule] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

  useEffect(() => {
    loadSchedule()
  }, [selectedDate])

  const loadSchedule = async () => {
    setLoading(true)
    try {
      const data = await InteractionService.getMySchedule({
        date: selectedDate,
      })
      setSchedule(data)
    } catch (error) {
      console.error('Erro ao carregar agenda:', error)
      showToast('Erro ao carregar agenda', 'error')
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
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Agenda</h1>
            <p className="text-sm opacity-70 mt-1">
              Gerencie seus compromissos e reuniões
            </p>
          </div>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className={`${inputBg} ${borderColor} border rounded px-4 py-2`}
          />
        </div>

        {/* Schedule Content */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 opacity-70">Carregando agenda...</p>
          </div>
        ) : schedule.length === 0 ? (
          <div className={`${cardBg} rounded-lg shadow p-12 text-center`}>
            <p className="text-lg opacity-70">Nenhum compromisso agendado para esta data</p>
          </div>
        ) : (
          <div className="space-y-4">
            {schedule.map((item) => (
              <div key={item.id} className={`${cardBg} rounded-lg shadow p-4`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{item.type}</h3>
                    <p className="text-sm opacity-70 mt-1">{item.content}</p>
                    <p className="text-xs opacity-50 mt-2">
                      Lead ID: {item.leadId} | Agente: {item.agentId}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleTimeString('pt-BR', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })
                        : '-'}
                    </p>
                    {item.duration && (
                      <p className="text-sm opacity-70">{item.duration} min</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default InteractionSchedulePage
