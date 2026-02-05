import Card from '../../shared/components/UI/Card'
import Table from '../../shared/components/UI/Table'
import { useThemeStore } from '../../shared/stores/themeStore'
import { useAuthStore } from '../../shared/stores/authStore'
import { useState, useEffect } from 'react'
import DashboardService from './dashboard.service'
import AgentStatusControl from '../../shared/components/AgentStatus/AgentStatusControl'

const DashboardPage = () => {
  const theme = useThemeStore((state) => state.theme)
  const user = useAuthStore((state) => state.user)
  const [loading, setLoading] = useState(true)
  const [dashboardData, setDashboardData] = useState(null)

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const apiData = await DashboardService.getSummary()
        const adaptedData = {
          stats: {
            clientes: {
              total: apiData.clientes?.total || 0,
              descartados: apiData.clientes?.descartados || 0,
              emTimes: apiData.clientes?.emTimes || 0,
              sem: (apiData.clientes?.total || 0) - (apiData.clientes?.emTimes || 0) - (apiData.clientes?.descartados || 0)
            },
            totalTimes: apiData.times?.totalAtivos || 0,
            totalAgentes: apiData.agentes?.totalCadastrados || 0
          },
          opcionaisAgentes: {
            entrada: parseFloat(apiData.financeiro?.entradaMensal || 0),
            saida: parseFloat(apiData.financeiro?.saidaMensal || 0)
          },
          movimentacoesFinanceiras: {
            entradaMensal: parseFloat(apiData.financeiro?.entradaMensal || 0),
            saidaMensal: parseFloat(apiData.financeiro?.saidaMensal || 0)
          },
          comentariosMes: apiData.agentes?.performance || [],
          movimentacoesMes: apiData.agentes?.performance || [],
          depositosMes: apiData.agentes?.performance || [],
          meuTime: apiData.meuTime || null,
          meuGerente: apiData.meuGerente || null
        }
        setDashboardData(adaptedData)
        setLoading(false)
      } catch (err) {
        console.error('Erro ao carregar dashboard:', err)
        setLoading(false)
        setDashboardData({
          stats: {
            clientes: { total: 553, descartados: 2, emTimes: 472, sem: 79 },
            totalTimes: 2,
            totalAgentes: 13
          },
          opcionaisAgentes: { entrada: 0, saida: 0 },
          movimentacoesFinanceiras: { entradaMensal: 42000, saidaMensal: 249.39 },
          comentariosMes: [
            { nome: 'Arthur A.', quantidade: 77 },
            { nome: 'Eduardo E.', quantidade: 19 },
            { nome: 'Bruno G.', quantidade: 16 }
          ],
          movimentacoesMes: [],
          depositosMes: []
        })
      }
    }
    fetchDashboard()
  }, [])

  const statsData = dashboardData?.stats || {}
  const comentariosMes = dashboardData?.comentariosMes || []
  const movimentacoesMes = dashboardData?.movimentacoesMes || []
  const depositosMes = dashboardData?.depositosMes || []
  const opcionaisAgentes = dashboardData?.opcionaisAgentes || { entrada: 0, saida: 0 }
  const movimentacoesFinanceiras = dashboardData?.movimentacoesFinanceiras || { entradaMensal: 42000, saidaMensal: 249.39 }
  const meuTime = dashboardData?.meuTime || null
  const meuGerente = dashboardData?.meuGerente || null
  const isAgent = user?.role?.toLowerCase() === 'agent'

  if (loading) {
    return (
      <div className="min-h-full flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-20 w-20 border-4 border-transparent border-t-blue-500 border-r-purple-500 mx-auto mb-4"></div>
            <div className="absolute inset-0 animate-pulse">
              <div className="h-20 w-20 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 mx-auto"></div>
            </div>
          </div>
          <p className={`text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent`}>
            Carregando dashboard...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-full space-y-8">
      {/* Header com gradiente */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 p-8 shadow-2xl">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-5xl font-black text-white mb-2 tracking-tight">
                Dashboard
              </h1>
              <p className="text-blue-100 text-lg">
                Visão geral do sistema de captação
              </p>
            </div>
            <div className="text-right">
              <p className="text-blue-100 text-sm">Última atualização</p>
              <p className="text-white font-bold text-xl">{new Date().toLocaleTimeString('pt-BR')}</p>
            </div>
          </div>
        </div>
        {/* Decoração de fundo */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-purple-500/20 rounded-full blur-3xl"></div>
      </div>

      {/* Agent Status Control - Apenas para agentes */}
      {user?.role?.toLowerCase() === 'agent' && (
        <AgentStatusControl />
      )}

      {/* Cards de Estatísticas - Mais modernos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card Clientes */}
        <div className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
          theme === 'dark'
            ? 'bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700'
            : 'bg-white shadow-lg border border-gray-100'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-sm font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>
                Clientes
              </h3>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
            <div className="mb-4">
              <p className={`text-5xl font-black ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {statsData.clientes?.total || 0}
              </p>
              <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>Total cadastrados</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className={`rounded-lg p-3 ${theme === 'dark' ? 'bg-slate-700/50' : 'bg-gray-50'}`}>
                <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>Descartados</p>
                <p className={`text-lg font-bold ${theme === 'dark' ? 'text-red-400' : 'text-red-600'}`}>{statsData.clientes?.descartados || 0}</p>
              </div>
              <div className={`rounded-lg p-3 ${theme === 'dark' ? 'bg-slate-700/50' : 'bg-gray-50'}`}>
                <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>Em Times</p>
                <p className={`text-lg font-bold ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>{statsData.clientes?.emTimes || 0}</p>
              </div>
              <div className={`rounded-lg p-3 ${theme === 'dark' ? 'bg-slate-700/50' : 'bg-gray-50'}`}>
                <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>Sem Time</p>
                <p className={`text-lg font-bold ${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'}`}>{statsData.clientes?.sem || 0}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Card Times */}
        <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-purple-600 to-pink-600 shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-purple-500/50">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-purple-100">
                Times Ativos
              </h3>
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-7xl font-black text-white mb-2">{statsData.totalTimes || 0}</p>
                <p className="text-purple-100 font-medium">Equipes trabalhando</p>
              </div>
              <div className="text-right">
                <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm">
                  <span className="text-2xl">📊</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card Agentes */}
        <div className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
          theme === 'dark'
            ? 'bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700'
            : 'bg-gradient-to-br from-gray-50 to-gray-100 shadow-lg'
        }`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-sm font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>
                Agentes
              </h3>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            </div>
            <div>
              <p className={`text-5xl font-black ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {statsData.totalAgentes || 0}
              </p>
              <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>Agentes cadastrados</p>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <div className="flex-1 h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"></div>
              <span className={`text-xs font-bold ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>100%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Cards exclusivos para AGENTES - Meu Time e Meu Gerente */}
      {isAgent && (meuTime || meuGerente) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card Meu Time */}
          {meuTime && (
            <div className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
              theme === 'dark'
                ? 'bg-gradient-to-br from-indigo-900 to-purple-900 border border-indigo-700'
                : 'bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg'
            }`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-100">
                    Meu Time
                  </h3>
                  <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <span className="text-2xl">👥</span>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-3xl font-black text-white mb-1">
                    {meuTime.nome}
                  </p>
                  <p className="text-indigo-200 text-sm">
                    ID: {meuTime.id}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg p-3 bg-white/10 backdrop-blur-sm">
                    <p className="text-xs text-indigo-200">Agentes</p>
                    <p className="text-2xl font-bold text-white">{meuTime.agentes || 0}</p>
                  </div>
                  <div className="rounded-lg p-3 bg-white/10 backdrop-blur-sm">
                    <p className="text-xs text-indigo-200">Clientes</p>
                    <p className="text-2xl font-bold text-white">{meuTime.clientes || 0}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Card Meu Gerente */}
          {meuGerente && (
            <div className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
              theme === 'dark'
                ? 'bg-gradient-to-br from-emerald-900 to-teal-900 border border-emerald-700'
                : 'bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg'
            }`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-100">
                    Meu Gerente
                  </h3>
                  <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <span className="text-2xl">👔</span>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-3xl font-black text-white mb-1">
                    {meuGerente.nome}
                  </p>
                  <p className="text-emerald-200 text-sm">
                    ID: {meuGerente.id}
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-white">
                    <span className="text-lg">📧</span>
                    <span className="text-sm">{meuGerente.email}</span>
                  </div>
                  {meuGerente.telefone && (
                    <div className="flex items-center gap-2 text-white">
                      <span className="text-lg">📞</span>
                      <span className="text-sm">{meuGerente.telefone}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Movimentações Financeiras - Redesenhado */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Opcionais de Agentes */}
        <div className={`rounded-2xl p-6 ${
          theme === 'dark'
            ? 'bg-slate-800/50 border border-slate-700'
            : 'bg-white shadow-lg'
        }`}>
          <h3 className={`text-lg font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Opcionais de Agentes
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 shadow-lg shadow-emerald-500/30">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                  </svg>
                </div>
                <div>
                  <p className="text-emerald-100 text-xs font-medium">Entrada</p>
                  <p className="text-white text-2xl font-black">${opcionaisAgentes.entrada.toFixed(2)}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="inline-flex px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm">
                  <span className="text-white text-sm font-bold">+0%</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 shadow-lg shadow-red-500/30">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
                  </svg>
                </div>
                <div>
                  <p className="text-red-100 text-xs font-medium">Saída</p>
                  <p className="text-white text-2xl font-black">${opcionaisAgentes.saida.toFixed(2)}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="inline-flex px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm">
                  <span className="text-white text-sm font-bold">0%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Movimentações Financeiras */}
        <div className="rounded-2xl p-6 bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 shadow-2xl shadow-blue-500/30">
          <h3 className="text-lg font-bold mb-6 text-white">
            Movimentações Financeiras
          </h3>
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-blue-100 text-sm font-medium">Entrada Mensal</span>
                <span className="text-white text-3xl font-black">
                  ${(movimentacoesFinanceiras.entradaMensal / 1000).toFixed(1)}k
                </span>
              </div>
              <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                {(() => {
                  const total = movimentacoesFinanceiras.entradaMensal + movimentacoesFinanceiras.saidaMensal
                  const percentage = total > 0 ? (movimentacoesFinanceiras.entradaMensal / total) * 100 : 0
                  return (
                    <div className="h-full bg-gradient-to-r from-green-400 to-emerald-400 rounded-full transition-all duration-500" style={{ width: `${percentage}%` }}></div>
                  )
                })()}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-blue-100 text-sm font-medium">Saída Mensal</span>
                <span className="text-white text-2xl font-black">
                  ${movimentacoesFinanceiras.saidaMensal.toFixed(2)}
                </span>
              </div>
              <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                {(() => {
                  const total = movimentacoesFinanceiras.entradaMensal + movimentacoesFinanceiras.saidaMensal
                  const percentage = total > 0 ? (movimentacoesFinanceiras.saidaMensal / total) * 100 : 0
                  return (
                    <div className="h-full bg-gradient-to-r from-red-400 to-pink-400 rounded-full transition-all duration-500" style={{ width: `${percentage}%` }}></div>
                  )
                })()}
              </div>
            </div>

            <div className="pt-4 border-t border-white/20">
              <div className="flex items-center justify-between">
                <span className="text-blue-100 text-sm font-medium">Saldo</span>
                <span className={`text-2xl font-black ${
                  (movimentacoesFinanceiras.entradaMensal - movimentacoesFinanceiras.saidaMensal) >= 0
                    ? 'text-green-300'
                    : 'text-red-300'
                }`}>
                  ${((movimentacoesFinanceiras.entradaMensal - movimentacoesFinanceiras.saidaMensal) / 1000).toFixed(1)}k
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabelas - Redesenhadas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="TOP COMENTÁRIOS">
          <div className="space-y-2">
            {comentariosMes.slice(0, 5).map((item, index) => (
              <div key={index} className={`flex items-center justify-between p-3 rounded-lg transition-all hover:scale-105 ${
                theme === 'dark' ? 'bg-slate-700/30 hover:bg-slate-700/50' : 'bg-gray-50 hover:bg-gray-100'
              }`}>
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    index === 0 ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white' :
                    index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-gray-700' :
                    index === 2 ? 'bg-gradient-to-br from-orange-400 to-red-500 text-white' :
                    theme === 'dark' ? 'bg-slate-600 text-slate-300' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {index + 1}
                  </div>
                  <span className={`font-medium ${theme === 'dark' ? 'text-slate-200' : 'text-gray-700'}`}>
                    {item.nome}
                  </span>
                </div>
                <span className={`px-3 py-1 rounded-full font-bold text-sm ${
                  theme === 'dark' ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-700'
                }`}>
                  {item.quantidade}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="MOVIMENTAÇÕES">
          {movimentacoesMes.length === 0 ? (
            <div className="text-center py-12">
              <div className={`inline-flex w-16 h-16 rounded-full items-center justify-center mb-3 ${
                theme === 'dark' ? 'bg-slate-700' : 'bg-gray-100'
              }`}>
                <span className="text-3xl">📊</span>
              </div>
              <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>
                Nenhuma movimentação
              </p>
            </div>
          ) : (
            <Table
              headers={[
                { label: 'Nome', align: 'left' },
                { label: 'Qtde', align: 'right' }
              ]}
              data={movimentacoesMes}
              renderRow={(item) => (
                <>
                  <td className={`py-3 font-medium ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>{item.nome}</td>
                  <td className="text-right py-3">
                    <span className={`px-3 py-1 rounded-full font-bold text-sm ${
                      theme === 'dark' ? 'bg-slate-700/50 text-slate-300' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {item.quantidade}
                    </span>
                  </td>
                </>
              )}
            />
          )}
        </Card>

        <Card title="DEPÓSITOS">
          {depositosMes.length === 0 ? (
            <div className="text-center py-12">
              <div className={`inline-flex w-16 h-16 rounded-full items-center justify-center mb-3 ${
                theme === 'dark' ? 'bg-slate-700' : 'bg-gray-100'
              }`}>
                <span className="text-3xl">💰</span>
              </div>
              <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>
                Nenhum depósito
              </p>
            </div>
          ) : (
            <Table
              headers={[
                { label: 'Nome', align: 'left' },
                { label: 'Valor', align: 'right' }
              ]}
              data={depositosMes}
              renderRow={(item) => (
                <>
                  <td className={`py-3 font-medium ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>{item.nome}</td>
                  <td className="text-right py-3">
                    <span className={`px-3 py-1 rounded-full font-bold text-sm ${
                      theme === 'dark' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {item.valor}
                    </span>
                  </td>
                </>
              )}
            />
          )}
        </Card>
      </div>
    </div>
  )
}

export default DashboardPage
