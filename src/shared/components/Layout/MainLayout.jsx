import { Outlet, useNavigate } from 'react-router-dom'
import DynamicSidebar from './DynamicSidebar'
import { useThemeStore } from '../../stores/themeStore'
import { useAuthStore } from '../../stores/authStore'
import { useState, useEffect, useRef } from 'react'
import { useLeadNotification } from '../../hooks/useLeadNotification'
import { useHealthCheck } from '../../hooks/useHealthCheck'
import LeadNotificationOverlay from '../LeadNotification/LeadNotificationOverlay'
import LeadWidget from '../LeadNotification/LeadWidget'

const MainLayout = () => {
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const navigate = useNavigate()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const userMenuRef = useRef(null)

  // Sistema de notificação de leads
  const {
    pendingLead,
    activeLead,
    acceptLead,
    rejectLead,
    viewLeadDetails,
    endAttendance,
    closeWidget
  } = useLeadNotification()

  // Sistema de health check do backend
  const { isBackendAlive, failedAttempts } = useHealthCheck()

  // Debug: monitorar pendingLead
  useEffect(() => {
    if (pendingLead) {
      console.log('🚨 MainLayout detectou pendingLead:', pendingLead)
    } else {
      console.log('💤 MainLayout: nenhum pendingLead')
    }
  }, [pendingLead])

  // Debug: monitorar activeLead
  useEffect(() => {
    if (activeLead) {
      console.log('🔥 MainLayout detectou activeLead:', activeLead)
    } else {
      console.log('💤 MainLayout: nenhum activeLead')
    }
  }, [activeLead])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Fecha dropdown ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleProfile = () => {
    setUserMenuOpen(false)
    // TODO: Navegar para página de perfil quando criada
    console.log('Ir para perfil')
  }

  return (
    <div className={`flex h-screen ${theme === 'dark' ? 'bg-slate-950' : 'bg-slate-50'} transition-colors duration-300`}>
      <DynamicSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header Bar - Premium */}
        <header className={`
          h-16 flex-shrink-0 border-b
          ${theme === 'dark'
            ? 'bg-gradient-to-r from-slate-900 via-slate-900 to-slate-900 border-slate-800'
            : 'bg-gradient-to-r from-white via-gray-50 to-white border-gray-200'
          }
          shadow-lg
        `}>
          <div className="h-full px-6 flex items-center justify-between">
            {/* Left - Breadcrumb/Title */}
            <div className="flex items-center gap-4">
              <h1 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Dashboard
              </h1>
              <div className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>
                / Home
              </div>
            </div>

            {/* Right - Actions */}
            <div className="flex items-center gap-4">
              {/* Backend Status Indicator */}
              {failedAttempts > 0 && (
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-orange-500/10 border border-orange-500/30">
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                  <span className="text-xs font-semibold text-orange-600">
                    Reconectando... ({failedAttempts}/3)
                  </span>
                </div>
              )}

              {/* Current Time */}
              <div className={`
                px-4 py-2 rounded-lg font-mono text-sm font-semibold
                ${theme === 'dark'
                  ? 'bg-slate-800 text-blue-400 border border-slate-700'
                  : 'bg-white text-blue-600 border border-gray-200 shadow-sm'
                }
              `}>
                {currentTime.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </div>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`
                  w-12 h-12 rounded-lg flex items-center justify-center
                  transition-all duration-300 group relative
                  ${theme === 'dark'
                    ? 'bg-slate-800 hover:bg-blue-600 text-yellow-400 border border-slate-700 hover:border-blue-500'
                    : 'bg-white hover:bg-blue-600 text-blue-600 hover:text-white border border-gray-200 shadow-sm'
                  }
                `}
                title={theme === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
              >
                {theme === 'dark' ? (
                  <svg className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 group-hover:rotate-45 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>

              {/* Notifications */}
              <button className={`
                w-12 h-12 rounded-lg flex items-center justify-center
                transition-all duration-300 relative
                ${theme === 'dark'
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700'
                  : 'bg-white hover:bg-gray-50 text-gray-600 hover:text-gray-900 border border-gray-200 shadow-sm'
                }
              `}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-bold border-2 border-slate-900">
                  3
                </span>
              </button>

              {/* User Menu Dropdown */}
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className={`
                    flex items-center gap-3 px-4 py-2 rounded-lg
                    transition-all duration-300
                    ${theme === 'dark'
                      ? 'bg-slate-800 hover:bg-slate-700 border border-slate-700'
                      : 'bg-white hover:bg-gray-50 border border-gray-200 shadow-sm'
                    }
                  `}
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/50">
                    {user?.full_name?.charAt(0) || 'U'}
                  </div>
                  <div className="hidden lg:block text-left">
                    <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {user?.full_name?.split(' ')[0] || 'Usuário'}
                    </p>
                    <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>
                      {user?.roles?.[0]?.name || 'Função'}
                    </p>
                  </div>
                  <svg
                    className={`w-4 h-4 transition-transform duration-300 ${userMenuOpen ? 'rotate-180' : ''} ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {userMenuOpen && (
                  <div className={`
                    absolute right-0 mt-2 w-56 rounded-xl shadow-2xl border overflow-hidden z-50
                    ${theme === 'dark'
                      ? 'bg-slate-800 border-slate-700'
                      : 'bg-white border-gray-200'
                    }
                  `}>
                    {/* User Info */}
                    <div className={`px-4 py-3 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
                      <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                        {user?.full_name || 'Usuário'}
                      </p>
                      <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>
                        {user?.email || 'email@exemplo.com'}
                      </p>
                    </div>

                    {/* Menu Items */}
                    <div className="py-1">
                      <button
                        onClick={handleProfile}
                        className={`
                          w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors
                          ${theme === 'dark'
                            ? 'text-slate-300 hover:bg-slate-700 hover:text-white'
                            : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                          }
                        `}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        Meu Perfil
                      </button>

                      <button
                        onClick={handleLogout}
                        className={`
                          w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors
                          ${theme === 'dark'
                            ? 'text-red-400 hover:bg-slate-700 hover:text-red-300'
                            : 'text-red-600 hover:bg-red-50 hover:text-red-700'
                          }
                        `}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Sair
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content with Premium Background */}
        <main className={`
          flex-1 overflow-y-auto relative
          ${theme === 'dark'
            ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950'
            : 'bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100'
          }
        `}>
          {/* Background Pattern/Decorations */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl ${theme === 'dark' ? 'bg-blue-500/5' : 'bg-blue-500/10'}`}></div>
            <div className={`absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl ${theme === 'dark' ? 'bg-purple-500/5' : 'bg-purple-500/10'}`}></div>
          </div>

          {/* Content Container */}
          <div className="relative z-10 p-6">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Lead Notification Overlay - BUM! quando chega lead novo */}
      {pendingLead && (
        <LeadNotificationOverlay
          lead={pendingLead}
          onAccept={acceptLead}
          onReject={rejectLead}
          onViewDetails={viewLeadDetails}
        />
      )}

      {/* Lead Widget - Widget flutuante durante atendimento */}
      {activeLead && (
        <LeadWidget
          lead={activeLead}
          onClose={closeWidget}
          onStartCall={() => {}}
          onEndCall={endAttendance}
        />
      )}
    </div>
  )
}

export default MainLayout
