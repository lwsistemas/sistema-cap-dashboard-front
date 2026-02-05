import { useState, useEffect } from 'react'
import { useThemeStore } from '../../shared/stores/themeStore'
import { useToast } from '../../shared/hooks/useToast'
import { useAuthStore } from '../../shared/stores/authStore'
import InteractionService from './services/interaction.service'

const InteractionTasksPage = () => {
  const { theme } = useThemeStore()
  const { showToast } = useToast()
  const user = useAuthStore((state) => state.user)

  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all') // all, pending, completed

  useEffect(() => {
    loadTasks()
  }, [filter])

  const loadTasks = async () => {
    setLoading(true)
    try {
      const data = await InteractionService.getMyTasks({
        type: 'task',
      })
      setTasks(data)
    } catch (error) {
      console.error('Erro ao carregar tarefas:', error)
      showToast('Erro ao carregar tarefas', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleToggleTask = async (taskId) => {
    try {
      await InteractionService.update(taskId, { completed: true })
      showToast('Tarefa atualizada', 'success')
      loadTasks()
    } catch (error) {
      console.error('Erro ao atualizar tarefa:', error)
      showToast('Erro ao atualizar tarefa', 'error')
    }
  }

  const bgColor = theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
  const cardBg = theme === 'dark' ? 'bg-gray-800' : 'bg-white'
  const textColor = theme === 'dark' ? 'text-gray-100' : 'text-gray-900'

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'pending') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  return (
    <div className={`min-h-screen ${bgColor} ${textColor} p-6`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Minhas Tarefas</h1>
            <p className="text-sm opacity-70 mt-1">
              Gerencie suas tarefas pendentes
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded transition ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-600 hover:bg-gray-700 text-white'
              }`}
            >
              Todas
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded transition ${
                filter === 'pending'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-600 hover:bg-gray-700 text-white'
              }`}
            >
              Pendentes
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 rounded transition ${
                filter === 'completed'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-600 hover:bg-gray-700 text-white'
              }`}
            >
              Concluídas
            </button>
          </div>
        </div>

        {/* Tasks List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 opacity-70">Carregando tarefas...</p>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className={`${cardBg} rounded-lg shadow p-12 text-center`}>
            <p className="text-lg opacity-70">Nenhuma tarefa encontrada</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`${cardBg} rounded-lg shadow p-4 flex items-center gap-4 ${
                  task.completed ? 'opacity-60' : ''
                }`}
              >
                <input
                  type="checkbox"
                  checked={task.completed || false}
                  onChange={() => handleToggleTask(task.id)}
                  className="w-5 h-5 cursor-pointer"
                />
                <div className="flex-1">
                  <h3
                    className={`font-semibold ${
                      task.completed ? 'line-through' : ''
                    }`}
                  >
                    {task.content || 'Tarefa sem descrição'}
                  </h3>
                  <p className="text-sm opacity-70 mt-1">
                    Lead ID: {task.leadId}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm opacity-70">
                    {task.createdAt
                      ? new Date(task.createdAt).toLocaleDateString('pt-BR')
                      : '-'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default InteractionTasksPage
