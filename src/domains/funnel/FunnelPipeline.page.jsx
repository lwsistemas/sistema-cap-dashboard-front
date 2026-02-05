import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useThemeStore } from '../../shared/stores/themeStore'
import { useToast } from '../../shared/hooks/useToast'
import FunnelService from './services/funnel.service'
import FunnelCard from './components/FunnelCard'
import CreateFunnelModal from './components/CreateFunnelModal'

/**
 * Página de Pipeline - Funil de Captação
 * Lista todos os funis criados com opções de criar, editar, duplicar e deletar
 */
const FunnelPipelinePage = () => {
  const navigate = useNavigate()
  const theme = useThemeStore((state) => state.theme)
  const { showToast } = useToast()

  // Estados
  const [funnels, setFunnels] = useState([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [filters, setFilters] = useState({
    is_active: null,
    search: ''
  })

  // Carregar funis
  useEffect(() => {
    loadFunnels()
  }, [filters])

  const loadFunnels = async () => {
    try {
      setLoading(true)
      const cleanFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, value]) => value !== null && value !== '')
      )
      const data = await FunnelService.list(cleanFilters)
      setFunnels(data.funnels || data || [])
    } catch (error) {
      console.error('Erro ao carregar funis:', error)
      showToast('Erro ao carregar funis', 'error')
    } finally {
      setLoading(false)
    }
  }

  // Criar funil
  const handleCreate = async (funnelData) => {
    try {
      const newFunnel = await FunnelService.create(funnelData)
      showToast('Funil criado com sucesso!', 'success')
      setShowCreateModal(false)
      loadFunnels()
      // Redirecionar para board (construtor)
      navigate(`/funnel/board?id=${newFunnel.id}`)
    } catch (error) {
      console.error('Erro ao criar funil:', error)
      showToast('Erro ao criar funil', 'error')
    }
  }

  // Duplicar funil
  const handleDuplicate = async (funnelId) => {
    try {
      await FunnelService.duplicate(funnelId)
      showToast('Funil duplicado com sucesso!', 'success')
      loadFunnels()
    } catch (error) {
      console.error('Erro ao duplicar funil:', error)
      showToast('Erro ao duplicar funil', 'error')
    }
  }

  // Deletar funil
  const handleDelete = async (funnelId) => {
    try {
      await FunnelService.delete(funnelId)
      showToast('Funil deletado com sucesso!', 'success')
      loadFunnels()
    } catch (error) {
      console.error('Erro ao deletar funil:', error)
      showToast('Erro ao deletar funil', 'error')
    }
  }

  // Toggle ativo/inativo
  const handleToggleActive = async (funnelId, currentStatus) => {
    try {
      await FunnelService.toggleActive(funnelId, !currentStatus)
      showToast(
        `Funil ${!currentStatus ? 'ativado' : 'desativado'} com sucesso!`,
        'success'
      )
      loadFunnels()
    } catch (error) {
      console.error('Erro ao alterar status do funil:', error)
      showToast('Erro ao alterar status', 'error')
    }
  }

  // Navegação
  const handleViewBuilder = (funnelId) => {
    navigate(`/funnel/board?id=${funnelId}`)
  }

  const handleViewAnalytics = (funnelId) => {
    navigate(`/funnel/journey?id=${funnelId}`)
  }

  return (
    <div className={`min-h-screen p-6 ${theme === 'dark' ? 'bg-slate-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
              🎯 Funis de Vendas
            </h1>
            <p className={`mt-2 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
              Gerencie seus funis de vendas e acompanhe a conversão de leads
            </p>
          </div>

          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center gap-2"
          >
            <span>➕</span>
            <span>Criar Funil</span>
          </button>
        </div>

        {/* Filtros */}
        <div className={`rounded-lg p-4 flex gap-4 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'}`}>
          {/* Search */}
          <div className="flex-1">
            <input
              type="text"
              placeholder="🔍 Buscar funil..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className={`w-full px-4 py-2 rounded-lg border ${
                theme === 'dark'
                  ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                  : 'bg-white border-gray-300 text-gray-800 placeholder-gray-400'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
          </div>

          {/* Status Filter */}
          <select
            value={filters.is_active === null ? 'all' : filters.is_active ? 'active' : 'inactive'}
            onChange={(e) =>
              setFilters({
                ...filters,
                is_active: e.target.value === 'all' ? null : e.target.value === 'active'
              })
            }
            className={`px-4 py-2 rounded-lg border ${
              theme === 'dark'
                ? 'bg-slate-700 border-slate-600 text-white'
                : 'bg-white border-gray-300 text-gray-800'
            } focus:outline-none focus:ring-2 focus:ring-blue-500`}
          >
            <option value="all">Todos</option>
            <option value="active">✅ Ativos</option>
            <option value="inactive">⏸️ Inativos</option>
          </select>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div
              className={`animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4 ${
                theme === 'dark' ? 'border-blue-400' : 'border-blue-600'
              }`}
            ></div>
            <p className={theme === 'dark' ? 'text-slate-300' : 'text-gray-600'}>
              Carregando funis...
            </p>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && funnels.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="text-6xl mb-4">🎯</p>
          <h3 className={`text-xl font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
            Nenhum funil criado ainda
          </h3>
          <p className={`mb-6 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
            Crie seu primeiro funil de vendas para começar a gerenciar suas conversões
          </p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-all"
          >
            ➕ Criar Primeiro Funil
          </button>
        </div>
      )}

      {/* Funnels Grid */}
      {!loading && funnels.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {funnels.map((funnel) => (
            <FunnelCard
              key={funnel.id}
              funnel={funnel}
              theme={theme}
              onViewBuilder={handleViewBuilder}
              onViewAnalytics={handleViewAnalytics}
              onDuplicate={handleDuplicate}
              onDelete={handleDelete}
              onToggleActive={handleToggleActive}
            />
          ))}
        </div>
      )}

      {/* Create Modal */}
      {showCreateModal && (
        <CreateFunnelModal
          theme={theme}
          onClose={() => setShowCreateModal(false)}
          onSubmit={handleCreate}
        />
      )}
    </div>
  )
}

export default FunnelPipelinePage
