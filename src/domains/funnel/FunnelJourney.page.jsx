import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useThemeStore } from '../../shared/stores/themeStore'
import { useToast } from '../../shared/hooks/useToast'
import FunnelService from './services/funnel.service'
import ConversionChart from './components/ConversionChart'
import StageMetrics from './components/StageMetrics'

/**
 * Jornada do Cliente - Funil de Captação
 * Exibe métricas, conversão e desempenho do funil
 */
const FunnelJourneyPage = () => {
  const [searchParams] = useSearchParams()
  const id = searchParams.get('id')
  const navigate = useNavigate()
  const theme = useThemeStore((state) => state.theme)
  const { showToast } = useToast()

  // Estados
  const [funnel, setFunnel] = useState(null)
  const [analytics, setAnalytics] = useState(null)
  const [conversionRates, setConversionRates] = useState([])
  const [leadsByStage, setLeadsByStage] = useState([])
  const [loading, setLoading] = useState(true)
  const [dateFilter, setDateFilter] = useState({
    start_date: null,
    end_date: null,
    period: '30d' // 7d, 30d, 90d, all
  })

  // Carregar dados
  useEffect(() => {
    loadAllData()
  }, [id, dateFilter.period])

  const loadAllData = async () => {
    try {
      setLoading(true)

      // Buscar dados em paralelo
      const [funnelData, analyticsData, conversionData, leadsData] = await Promise.all([
        FunnelService.getById(id),
        FunnelService.getAnalytics(id, getDateFilterParams()),
        FunnelService.getConversionRates(id, getDateFilterParams()),
        FunnelService.getLeadsByStage(id)
      ])

      setFunnel(funnelData.funnel || funnelData)
      setAnalytics(analyticsData)
      setConversionRates(conversionData.rates || conversionData || [])
      setLeadsByStage(leadsData.stages || leadsData || [])
    } catch (error) {
      console.error('Erro ao carregar analytics:', error)
      showToast('Erro ao carregar analytics', 'error')
    } finally {
      setLoading(false)
    }
  }

  const getDateFilterParams = () => {
    if (dateFilter.period === 'all') return {}

    const now = new Date()
    const daysMap = { '7d': 7, '30d': 30, '90d': 90 }
    const days = daysMap[dateFilter.period] || 30

    const startDate = new Date(now)
    startDate.setDate(startDate.getDate() - days)

    return {
      start_date: startDate.toISOString().split('T')[0],
      end_date: now.toISOString().split('T')[0]
    }
  }

  if (loading) {
    return (
      <div className={`flex items-center justify-center h-screen ${theme === 'dark' ? 'bg-slate-900' : 'bg-gray-50'}`}>
        <div className="text-center">
          <div className={`animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4 ${theme === 'dark' ? 'border-blue-400' : 'border-blue-600'}`}></div>
          <p className={theme === 'dark' ? 'text-slate-300' : 'text-gray-600'}>
            Carregando analytics...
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

  const totalLeads = analytics?.total_leads || 0
  const totalConverted = analytics?.total_converted || 0
  const avgConversionRate = analytics?.avg_conversion_rate || 0
  const avgStageDuration = analytics?.avg_stage_duration || 0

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
              📊 Analytics - {funnel.name}
            </h1>
            <p className={`mt-2 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
              Acompanhe o desempenho e conversão do seu funil
            </p>
          </div>

          {/* Period Filter */}
          <select
            value={dateFilter.period}
            onChange={(e) => setDateFilter({ ...dateFilter, period: e.target.value })}
            className={`px-4 py-2 rounded-lg border ${
              theme === 'dark'
                ? 'bg-slate-800 border-slate-600 text-white'
                : 'bg-white border-gray-300 text-gray-800'
            } focus:outline-none focus:ring-2 focus:ring-blue-500`}
          >
            <option value="7d">Últimos 7 dias</option>
            <option value="30d">Últimos 30 dias</option>
            <option value="90d">Últimos 90 dias</option>
            <option value="all">Todo período</option>
          </select>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {/* Total Leads */}
        <div className={`rounded-lg p-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'}`}>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">👥</span>
            <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
              Total de Leads
            </p>
          </div>
          <p className={`text-4xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
            {totalLeads}
          </p>
        </div>

        {/* Total Convertidos */}
        <div className={`rounded-lg p-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'}`}>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">✅</span>
            <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
              Convertidos
            </p>
          </div>
          <p className={`text-4xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
            {totalConverted}
          </p>
        </div>

        {/* Taxa de Conversão */}
        <div className={`rounded-lg p-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'}`}>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">📈</span>
            <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
              Taxa de Conversão
            </p>
          </div>
          <p className={`text-4xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
            {avgConversionRate}%
          </p>
        </div>

        {/* Tempo Médio */}
        <div className={`rounded-lg p-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'}`}>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">⏱️</span>
            <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
              Tempo Médio
            </p>
          </div>
          <p className={`text-4xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
            {avgStageDuration}d
          </p>
        </div>
      </div>

      {/* Conversion Chart */}
      <div className={`rounded-lg p-6 mb-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'}`}>
        <h3 className={`text-xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
          📊 Funil de Conversão
        </h3>
        <ConversionChart
          stages={leadsByStage}
          theme={theme}
        />
      </div>

      {/* Stage Metrics */}
      <div className={`rounded-lg p-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'}`}>
        <h3 className={`text-xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
          📋 Métricas por Etapa
        </h3>
        <StageMetrics
          stages={leadsByStage}
          conversionRates={conversionRates}
          theme={theme}
        />
      </div>
    </div>
  )
}

export default FunnelJourneyPage
