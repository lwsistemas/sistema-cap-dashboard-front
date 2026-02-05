import { useState } from 'react'
import AddNoteModal from './AddNoteModal'
import ChangeStatusModal from './ChangeStatusModal'
import LogCallModal from './LogCallModal'
import ScheduleMeetingModal from '../../interaction/components/ScheduleMeetingModal'
import ScheduleFollowupModal from '../../interaction/components/ScheduleFollowupModal'
import { useToast } from '../../../shared/hooks/useToast'

const QuickActions = ({ client, onNewInteraction, onStatusChange, theme }) => {
  const { showToast } = useToast()
  // Estados dos modals
  const [showAddNote, setShowAddNote] = useState(false)
  const [showChangeStatus, setShowChangeStatus] = useState(false)
  const [showLogCall, setShowLogCall] = useState(false)
  const [showScheduleMeeting, setShowScheduleMeeting] = useState(false)
  const [showScheduleFollowup, setShowScheduleFollowup] = useState(false)

  // Ações rápidas
  const quickActions = [
    {
      id: 'add_note',
      icon: '📝',
      label: 'Adicionar Nota',
      color: 'bg-blue-500 hover:bg-blue-600',
      onClick: () => setShowAddNote(true)
    },
    {
      id: 'change_status',
      icon: '🔄',
      label: 'Mudar Status',
      color: 'bg-purple-500 hover:bg-purple-600',
      onClick: () => setShowChangeStatus(true)
    },
    {
      id: 'log_call',
      icon: '📞',
      label: 'Registrar Ligação',
      color: 'bg-green-500 hover:bg-green-600',
      onClick: () => setShowLogCall(true)
    },
    {
      id: 'send_email',
      icon: '📧',
      label: 'Enviar E-mail',
      color: 'bg-indigo-500 hover:bg-indigo-600',
      onClick: () => showToast('Funcionalidade em desenvolvimento', 'info')
    },
    {
      id: 'schedule_meeting',
      icon: '🤝',
      label: 'Agendar Reunião',
      color: 'bg-yellow-500 hover:bg-yellow-600',
      onClick: () => setShowScheduleMeeting(true)
    },
    {
      id: 'schedule_followup',
      icon: '⏰',
      label: 'Agendar Follow-up',
      color: 'bg-pink-500 hover:bg-pink-600',
      onClick: () => setShowScheduleFollowup(true)
    }
  ]

  return (
    <div className="space-y-6">
      {/* Quick Actions Card */}
      <div className={`rounded-lg shadow-sm p-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
          <span>⚡</span>
          <span>Ações Rápidas</span>
        </h3>

        <div className="grid grid-cols-1 gap-3">
          {quickActions.map((action) => (
            <button
              key={action.id}
              onClick={action.onClick}
              className={`${action.color} text-white py-3 px-4 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center gap-3`}
            >
              <span className="text-2xl">{action.icon}</span>
              <span>{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Client Info Card */}
      <div className={`rounded-lg shadow-sm p-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
          <span>ℹ️</span>
          <span>Informações</span>
        </h3>

        <div className="space-y-3">
          <div>
            <p className={`text-xs mb-1 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>ID</p>
            <p className={`text-sm font-mono px-2 py-1 rounded ${theme === 'dark' ? 'bg-slate-700 text-slate-200' : 'bg-gray-50 text-gray-800'}`}>
              {client.id}
            </p>
          </div>

          {client.created_at && (
            <div>
              <p className={`text-xs mb-1 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>Data de Cadastro</p>
              <p className={`text-sm ${theme === 'dark' ? 'text-slate-200' : 'text-gray-800'}`}>
                {new Date(client.created_at).toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          )}

          {client.assigned_to && (
            <div>
              <p className={`text-xs mb-1 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>Responsável</p>
              <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-slate-200' : 'text-gray-800'}`}>{client.assigned_to}</p>
            </div>
          )}

          {client.team_name && (
            <div>
              <p className={`text-xs mb-1 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>Time</p>
              <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-slate-200' : 'text-gray-800'}`}>{client.team_name}</p>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showAddNote && (
        <AddNoteModal
          client={client}
          onClose={() => setShowAddNote(false)}
          onSuccess={onNewInteraction}
        />
      )}

      {showChangeStatus && (
        <ChangeStatusModal
          client={client}
          onClose={() => setShowChangeStatus(false)}
          onSuccess={(newStatus) => {
            onStatusChange(newStatus)
            onNewInteraction()
          }}
        />
      )}

      {showLogCall && (
        <LogCallModal
          client={client}
          onClose={() => setShowLogCall(false)}
          onSuccess={onNewInteraction}
        />
      )}

      {showScheduleMeeting && (
        <ScheduleMeetingModal
          client={client}
          onClose={() => setShowScheduleMeeting(false)}
          onSuccess={onNewInteraction}
        />
      )}

      {showScheduleFollowup && (
        <ScheduleFollowupModal
          client={client}
          onClose={() => setShowScheduleFollowup(false)}
          onSuccess={onNewInteraction}
        />
      )}
    </div>
  )
}

export default QuickActions
