import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useThemeStore } from '../../shared/stores/themeStore'
import { useToast } from '../../shared/hooks/useToast'
import FunnelService from './services/funnel.service'
import StageCard from './components/StageCard'
import AddStageModal from './components/AddStageModal'

/**
 * Quadro Kanban - Funil de Captação
 * Permite adicionar, editar, reordenar e remover etapas do funil
 */
const FunnelBoardPage = () => {
  const [searchParams] = useSearchParams()
  const id = searchParams.get('id')
  const navigate = useNavigate()
  const theme = useThemeStore((state) => state.theme)
  const { showToast } = useToast()

  // Estados
  const [funnel, setFunnel] = useState(null)
  const [stages, setStages] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddStageModal, setShowAddStageModal] = useState(false)
  const [editingStage, setEditingStage] = useState(null)
  const [draggedStage, setDraggedStage] = useState(null)

  // Carregar funil
  useEffect(() => {
    loadFunnel()
  }, [id])

  const loadFunnel = async () => {
    try {
      setLoading(true)
      const data = await FunnelService.getById(id)
      setFunnel(data.funnel || data)
      setStages((data.funnel?.stages || data.stages || []).sort((a, b) => a.order - b.order))
    } catch (error) {
      console.error('Erro ao carregar funil:', error)
      showToast('Erro ao carregar funil', 'error')
      navigate('/funnel/pipeline')
    } finally {
      setLoading(false)
    }
  }

  // Adicionar etapa
  const handleAddStage = async (stageData) => {
    try {
      await FunnelService.addStage(id, {
        ...stageData,
        order: stages.length + 1
      })
      showToast('Etapa adicionada com sucesso!', 'success')
      setShowAddStageModal(false)
      loadFunnel()
    } catch (error) {
      console.error('Erro ao adicionar etapa:', error)
      showToast('Erro ao adicionar etapa', 'error')
    }
  }

  // Editar etapa
  const handleEditStage = async (stageId, stageData) => {
    try {
      await FunnelService.updateStage(id, stageId, stageData)
      showToast('Etapa atualizada com sucesso!', 'success')
      setEditingStage(null)
      loadFunnel()
    } catch (error) {
      console.error('Erro ao atualizar etapa:', error)
      showToast('Erro ao atualizar etapa', 'error')
    }
  }

  // Deletar etapa
  const handleDeleteStage = async (stageId) => {
    try {
      await FunnelService.deleteStage(id, stageId)
      showToast('Etapa removida com sucesso!', 'success')
      loadFunnel()
    } catch (error) {
      console.error('Erro ao remover etapa:', error)
      showToast('Erro ao remover etapa', 'error')
    }
  }

  // Drag & Drop
  const handleDragStart = (stage) => {
    setDraggedStage(stage)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  const handleDrop = async (targetStage) => {
    if (!draggedStage || draggedStage.id === targetStage.id) return

    const newStages = [...stages]
    const draggedIndex = newStages.findIndex((s) => s.id === draggedStage.id)
    const targetIndex = newStages.findIndex((s) => s.id === targetStage.id)

    // Reordenar
    newStages.splice(draggedIndex, 1)
    newStages.splice(targetIndex, 0, draggedStage)

    // Atualizar ordem local
    setStages(newStages)

    try {
      // Salvar nova ordem no backend
      await FunnelService.reorderStages(
        id,
        newStages.map((s) => s.id)
      )
      showToast('Ordem atualizada com sucesso!', 'success')
      setDraggedStage(null)
      loadFunnel()
    } catch (error) {
      console.error('Erro ao reordenar etapas:', error)
      showToast('Erro ao reordenar etapas', 'error')
      // Reverter em caso de erro
      loadFunnel()
    }
  }

  if (loading) {
    return (
      <div className={`flex items-center justify-center h-screen ${theme === 'dark' ? 'bg-slate-900' : 'bg-gray-50'}`}>
        <div className="text-center">
          <div className={`animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4 ${theme === 'dark' ? 'border-blue-400' : 'border-blue-600'}`}></div>
          <p className={theme === 'dark' ? 'text-slate-300' : 'text-gray-600'}>
            Carregando funil...
          </p>
        </div>
      </div>
    )
  }

  if (!funnel) {
    return (
      <div className={`flex items-center justify-center h-screen ${theme === 'dark' ? 'bg-slate-900' : 'bg-gray-50'}`}>
        <div className="text-center">
          <p className="text-4xl mb-4">❌</p>
          <p className={theme === 'dark' ? 'text-slate-300' : 'text-gray-600'}>
            Funil não encontrado
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen p-6 ${theme === 'dark' ? 'bg-slate-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/funnel/pipeline')}
          className={`mb-4 flex items-center gap-2 ${theme === 'dark' ? 'text-slate-300 hover:text-white' : 'text-gray-600 hover:text-gray-800'}`}
        >
          <span>←</span>
          <span>Voltar</span>
        </button>

        <div className="flex items-center justify-between">
          <div>
            <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
              🔧 {funnel.name}
            </h1>
            <p className={`mt-2 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
              Construa e personalize as etapas do seu funil de vendas
            </p>
          </div>

          <button
            onClick={() => setShowAddStageModal(true)}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center gap-2"
          >
            <span>➕</span>
            <span>Adicionar Etapa</span>
          </button>
        </div>
      </div>

      {/* Info Card */}
      <div className={`rounded-lg p-4 mb-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'}`}>
        <div className="flex items-center gap-6">
          <div>
            <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
              Total de Etapas
            </p>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
              {stages.length}
            </p>
          </div>
          <div className={`h-12 w-px ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-200'}`}></div>
          <div>
            <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
              💡 Dica: Arraste as etapas para reordenar
            </p>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {stages.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="text-6xl mb-4">📊</p>
          <h3 className={`text-xl font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
            Nenhuma etapa criada
          </h3>
          <p className={`mb-6 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
            Adicione a primeira etapa para começar a construir seu funil
          </p>
          <button
            onClick={() => setShowAddStageModal(true)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-all"
          >
            ➕ Adicionar Primeira Etapa
          </button>
        </div>
      )}

      {/* Stages Flow */}
      {stages.length > 0 && (
        <div className="space-y-6">
          {stages.map((stage, index) => (
            <div key={stage.id}>
              <StageCard
                stage={stage}
                index={index}
                totalStages={stages.length}
                theme={theme}
                onEdit={() => setEditingStage(stage)}
                onDelete={handleDeleteStage}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              />

              {/* Arrow */}
              {index < stages.length - 1 && (
                <div className="flex justify-center py-4">
                  <span className="text-4xl animate-bounce">↓</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add Stage Modal */}
      {showAddStageModal && (
        <AddStageModal
          theme={theme}
          onClose={() => setShowAddStageModal(false)}
          onSubmit={handleAddStage}
        />
      )}

      {/* Edit Stage Modal */}
      {editingStage && (
        <AddStageModal
          theme={theme}
          stage={editingStage}
          isEdit
          onClose={() => setEditingStage(null)}
          onSubmit={(data) => handleEditStage(editingStage.id, data)}
        />
      )}
    </div>
  )
}

export default FunnelBoardPage
