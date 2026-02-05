import { Link, useLocation } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'
import { useThemeStore } from '../../stores/themeStore'
import { useState, useEffect } from 'react'
import { api } from '../../../config/api'

const Sidebar = () => {
  const location = useLocation()
  const user = useAuthStore((state) => state.user)
  const theme = useThemeStore((state) => state.theme)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [systemHealth, setSystemHealth] = useState('online')
  const [collapsedSections, setCollapsedSections] = useState({})
  const [sidebarExpanded, setSidebarExpanded] = useState(true)
  const [menuItems, setMenuItems] = useState([])
  const [userPermissions, setUserPermissions] = useState([])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await api.get('/menu')
        setMenuItems(response.data.menu || [])
        setUserPermissions(response.data.permissions || [])
      } catch (error) {
        console.error('Erro ao carregar menu:', error)
        // Fallback para menu básico se falhar
        setMenuItems([
          {
            id: 'dashboard',
            label: 'Dashboard',
            icon: 'dashboard',
            path: '/dashboard',
            permission: 'view_dashboard'
          }
        ])
      }
    }
    fetchMenu()
  }, [])

  const toggleSection = (sectionKey) => {
    setCollapsedSections(prev => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }))
  }

  const toggleSidebar = () => {
    setSidebarExpanded(prev => !prev)
    // Colapsa todas as seções quando fecha a sidebar
    if (sidebarExpanded) {
      const allCollapsed = {}
      menuItems.forEach(item => {
        if (item.children) {
          allCollapsed[item.id] = true
        }
      })
      setCollapsedSections(allCollapsed)
    }
  }

  const hasPermission = (permission) => {
    if (!permission) return true
    return userPermissions.includes(permission)
  }

  const renderIcon = (iconName) => {
    const iconMap = {
      'dashboard': '📊',
      'briefcase': '💼',
      'users': '👥',
      'user-tie': '👔',
      'user-check': '✅',
      'list': '📋',
      'user-plus': '➕',
      'check-circle': '✔️',
      'alert-triangle': '⚠️',
      'trash-2': '🗑️',
      'git-branch': '🔀',
      'filter': '🔽',
      'columns': '📊',
      'trending-up': '📈',
      'map': '🗺️',
      'message-circle': '💬',
      'calendar': '📅',
      'check-square': '☑️',
      'clock': '⏰',
      'file-text': '📄',
      'edit': '✏️',
      'send': '📤',
      'plus': '➕',
      'file-signature': '📝',
      'refresh-cw': '🔄',
      'dollar-sign': '💰',
      'pie-chart': '📊',
      'credit-card': '💳',
      'file-invoice': '🧾',
      'arrow-down-circle': '⬇️',
      'bar-chart': '📊',
      'heart': '❤️',
      'activity': '📈',
      'user-x': '❌',
      'smile': '😊',
      'bar-chart-2': '📊',
      'percent': '%',
      'target': '🎯',
      'settings': '⚙️',
      'tag': '🏷️',
      'layers': '📚',
      'shield': '🛡️',
      'link': '🔗',
      'cpu': '💻',
      'help-circle': '❓',
      'archive': '📦'
    }
    return iconMap[iconName] || '📌'
  }

  const menuSections = [
    {
      key: 'dashboard',
      label: 'Dashboard',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      items: [
        { path: '/', label: 'Home', icon: '●' }
      ]
    },
    {
      key: 'operations',
      label: 'Operações',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      items: [
        { path: '/teams', label: 'Times', icon: '●' },
        { path: '/managers', label: 'Gerentes', icon: '●' },
        { path: '/agents', label: 'Agentes', icon: '●' }
      ]
    },
    {
      key: 'clients',
      label: 'Clientes',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      items: [
        { path: '/clients', label: 'Todos os Clientes', icon: '●' },
        { path: '/clients/discarded', label: 'Descartados', icon: '●' },
        { path: '/clients/route', label: 'Direcionamento', icon: '●' }
      ]
    },
    {
      key: 'financial',
      label: 'Financeiro',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      items: [
        { path: '/financial', label: 'Visão Geral', icon: '●' }
      ]
    },
    {
      key: 'config',
      label: 'Configurações',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      items: [
        { path: '/brands', label: 'Marcas', icon: '●' },
        { path: '/platforms', label: 'Plataformas', icon: '●' },
        { path: '/captures', label: 'Captações', icon: '●' },
        { path: '/whitelist', label: 'Whitelist', icon: '●' }
      ]
    },
    {
      key: 'system',
      label: 'Sistema',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      items: [
        { path: '/support', label: 'Suporte', icon: '●' },
        { path: '/history', label: 'Histórico', icon: '●' },
        { path: '/logout', label: 'Sair', icon: '●' }
      ]
    }
  ]

  return (
    <aside className={`
      ${sidebarExpanded ? 'w-72' : 'w-20'}
      ${theme === 'dark'
        ? 'bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white border-slate-700/50'
        : 'bg-gradient-to-b from-white via-gray-50 to-white text-gray-900 border-gray-200'
      }
      flex-shrink-0 border-r shadow-2xl flex flex-col
      transition-all duration-300 ease-in-out
    `}>
      {/* Logo/Header - Premium */}
      <div className={`
        h-20 flex items-center justify-center border-b flex-shrink-0 relative overflow-hidden
        ${theme === 'dark'
          ? 'bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 border-blue-500/20'
          : 'bg-gradient-to-r from-white via-blue-50 to-white border-blue-200'
        }
      `}>
        <div className={`absolute inset-0 ${theme === 'dark' ? 'bg-blue-500/5' : 'bg-blue-500/10'}`}></div>

        {sidebarExpanded ? (
          <Link to="/" className="text-2xl font-bold tracking-wider hover:scale-105 transition-transform duration-300 relative z-10">
            <span className={`bg-gradient-to-r bg-clip-text text-transparent ${
              theme === 'dark' ? 'from-white via-blue-200 to-white' : 'from-gray-900 via-blue-700 to-gray-900'
            }`}>
              CAP
            </span>
            <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent">
              SYSTEM
            </span>
          </Link>
        ) : (
          <Link to="/" className="text-2xl font-bold hover:scale-105 transition-transform duration-300 relative z-10">
            <span className="bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent">
              C
            </span>
          </Link>
        )}

        {/* Toggle Button */}
        <button
          onClick={toggleSidebar}
          className={`
            absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg
            flex items-center justify-center transition-all duration-300 border z-20
            ${theme === 'dark'
              ? 'bg-slate-800 hover:bg-blue-600 border-slate-700 hover:border-blue-500 text-white'
              : 'bg-white hover:bg-blue-600 border-gray-300 hover:border-blue-500 text-gray-700 hover:text-white'
            }
          `}
        >
          <svg
            className={`w-4 h-4 transition-transform duration-300 ${sidebarExpanded ? '' : 'rotate-180'}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
          </svg>
        </button>
      </div>

      {/* User Profile - Premium */}
      {sidebarExpanded ? (
        <div className={`
          p-4 border-b flex-shrink-0 backdrop-blur-sm
          ${theme === 'dark'
            ? 'bg-gradient-to-br from-slate-900/50 to-slate-950/80 border-slate-700/30'
            : 'bg-gradient-to-br from-gray-50/50 to-white/80 border-gray-200'
          }
        `}>
          <div className={`
            flex items-center gap-3 p-2 rounded-xl border hover:border-blue-500/30 transition-all duration-300
            ${theme === 'dark'
              ? 'bg-slate-900/50 border-slate-700/50'
              : 'bg-white border-gray-200'
            }
          `}>
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/50">
                {user?.full_name?.charAt(0) || 'U'}
              </div>
              <div className={`absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 animate-pulse ${
                theme === 'dark' ? 'border-slate-900' : 'border-white'
              }`}></div>
            </div>
            <div className="flex-1 min-w-0">
              <p className={`font-semibold text-sm truncate ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {user?.full_name || 'Usuário'}
              </p>
              <p className={`text-xs truncate font-medium ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>
                {user?.roles?.[0]?.name || 'Função'}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className={`
          p-2 border-b flex-shrink-0 backdrop-blur-sm flex justify-center
          ${theme === 'dark'
            ? 'bg-gradient-to-br from-slate-900/50 to-slate-950/80 border-slate-700/30'
            : 'bg-gradient-to-br from-gray-50/50 to-white/80 border-gray-200'
          }
        `}>
          <div className="relative">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/50">
              {user?.full_name?.charAt(0) || 'U'}
            </div>
            <div className={`absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 animate-pulse ${
              theme === 'dark' ? 'border-slate-900' : 'border-white'
            }`}></div>
          </div>
        </div>
      )}

      {/* Navigation - Premium with Collapsible Sections */}
      <nav className={`${sidebarExpanded ? 'p-3' : 'p-2'} overflow-y-auto flex-1 custom-scrollbar`}>
        <div className="space-y-1">
          {menuSections.map((section) => {
            const isCollapsed = collapsedSections[section.key]
            const hasActiveItem = section.items.some(item => location.pathname === item.path)

            return (
              <div key={section.key} className="mb-2">
                {sidebarExpanded ? (
                  <>
                    {/* Section Header - Expanded */}
                    <button
                      onClick={() => toggleSection(section.key)}
                      className={`
                        w-full flex items-center justify-between px-3 py-2.5 rounded-lg
                        text-xs font-bold uppercase tracking-wider
                        transition-all duration-300
                        ${hasActiveItem
                          ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-400 border border-blue-500/30'
                          : theme === 'dark'
                            ? 'text-slate-400 hover:text-white hover:bg-slate-800/50 border border-transparent'
                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 border border-transparent'
                        }
                      `}
                    >
                      <div className="flex items-center gap-2">
                        <span className={hasActiveItem ? 'text-blue-400' : theme === 'dark' ? 'text-slate-500' : 'text-gray-400'}>
                          {section.icon}
                        </span>
                        <span>{section.label}</span>
                      </div>
                      <svg
                        className={`w-4 h-4 transition-transform duration-300 ${isCollapsed ? '' : 'rotate-180'}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {/* Section Items - Expanded */}
                    <div className={`
                      overflow-hidden transition-all duration-300
                      ${isCollapsed ? 'max-h-0 opacity-0' : 'max-h-96 opacity-100 mt-1'}
                    `}>
                      <ul className="space-y-0.5 ml-2">
                        {section.items.map((item) => {
                          const isActive = location.pathname === item.path

                          return (
                            <li key={item.path}>
                              <Link
                                to={item.path}
                                className={`
                                  flex items-center gap-3 px-4 py-2.5 rounded-lg
                                  font-medium text-sm
                                  transition-all duration-300
                                  border-l-2
                                  ${isActive
                                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/30 border-l-blue-400 translate-x-1'
                                    : theme === 'dark'
                                      ? 'text-slate-300 hover:bg-slate-800/70 hover:text-white hover:translate-x-1 border-l-transparent hover:border-l-slate-600'
                                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900 hover:translate-x-1 border-l-transparent hover:border-l-gray-300'
                                  }
                                `}
                              >
                                <span className={`text-xs ${isActive ? 'text-blue-200 scale-125' : 'text-slate-500'} transition-all duration-300`}>
                                  {item.icon}
                                </span>
                                <span>{item.label}</span>
                                {isActive && (
                                  <span className="ml-auto w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                                )}
                              </Link>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  </>
                ) : (
                  /* Collapsed Mode - Only Icons */
                  <div className="flex flex-col gap-1">
                    {section.items.map((item) => {
                      const isActive = location.pathname === item.path

                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          title={item.label}
                          className={`
                            w-12 h-12 rounded-lg flex items-center justify-center
                            transition-all duration-300 relative group
                            ${isActive
                              ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/50'
                              : theme === 'dark'
                                ? 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                            }
                          `}
                        >
                          <span className="relative z-10">
                            {section.icon}
                          </span>
                          {isActive && (
                            <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-400 rounded-full"></span>
                          )}

                          {/* Tooltip */}
                          <div className="absolute left-full ml-2 px-3 py-2 bg-slate-800 text-white text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 border border-slate-700">
                            {item.label}
                            <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-slate-800"></div>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </nav>

      {/* System Info Footer - Premium */}
      {sidebarExpanded ? (
        <div className={`
          p-4 border-t flex-shrink-0 space-y-2
          ${theme === 'dark'
            ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-slate-700/50'
            : 'bg-gradient-to-br from-white via-gray-50 to-white border-gray-200'
          }
        `}>
          {/* System Health */}
          <div className={`
            flex items-center justify-between text-xs p-2 rounded-lg border
            ${theme === 'dark'
              ? 'bg-slate-900/50 border-slate-700/30'
              : 'bg-white border-gray-200'
            }
          `}>
            <span className={`font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>Status:</span>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${systemHealth === 'online' ? 'bg-green-500 animate-pulse shadow-lg shadow-green-500/50' : 'bg-red-500'}`}></div>
              <span className="text-green-400 font-bold uppercase tracking-wider">{systemHealth}</span>
            </div>
          </div>

          {/* Build Version */}
          <div className={`flex items-center justify-between text-xs p-2 rounded-lg ${
            theme === 'dark' ? 'bg-slate-900/30' : 'bg-gray-50'
          }`}>
            <span className={`font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>Build:</span>
            <span className={`font-mono font-semibold ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>v1.0.0-beta</span>
          </div>

          {/* Current Time */}
          <div className={`flex items-center justify-between text-xs p-2 rounded-lg ${
            theme === 'dark' ? 'bg-slate-900/30' : 'bg-gray-50'
          }`}>
            <span className={`font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>Hora:</span>
            <span className={`font-mono font-semibold ${theme === 'dark' ? 'text-slate-200' : 'text-gray-900'}`}>
              {currentTime.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </span>
          </div>

          {/* Date */}
          <div className={`
            flex items-center justify-between text-xs p-2 rounded-lg border
            ${theme === 'dark'
              ? 'bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-500/20'
              : 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200'
            }
          `}>
            <span className={`font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>Data:</span>
            <span className={`font-mono font-semibold ${theme === 'dark' ? 'text-blue-300' : 'text-blue-700'}`}>
              {currentTime.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })}
            </span>
          </div>
        </div>
      ) : (
        <div className={`
          p-2 border-t flex-shrink-0 flex flex-col items-center gap-2
          ${theme === 'dark'
            ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-slate-700/50'
            : 'bg-gradient-to-br from-white via-gray-50 to-white border-gray-200'
          }
        `}>
          {/* Health Indicator */}
          <div className={`
            w-12 h-12 rounded-lg border flex items-center justify-center relative group
            ${theme === 'dark'
              ? 'bg-slate-900/50 border-slate-700/30'
              : 'bg-white border-gray-200'
            }
          `}>
            <div className={`w-3 h-3 rounded-full ${systemHealth === 'online' ? 'bg-green-500 animate-pulse shadow-lg shadow-green-500/50' : 'bg-red-500'}`}></div>
            {/* Tooltip */}
            <div className={`
              absolute left-full ml-2 px-3 py-2 text-xs rounded-lg
              opacity-0 invisible group-hover:opacity-100 group-hover:visible
              transition-all duration-200 whitespace-nowrap z-50 border
              ${theme === 'dark'
                ? 'bg-slate-800 text-white border-slate-700'
                : 'bg-white text-gray-900 border-gray-200 shadow-lg'
              }
            `}>
              Status: {systemHealth.toUpperCase()}
              <div className={`absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent ${
                theme === 'dark' ? 'border-r-slate-800' : 'border-r-white'
              }`}></div>
            </div>
          </div>

          {/* Clock */}
          <div className={`
            w-12 h-12 rounded-lg flex items-center justify-center text-[10px] font-mono relative group
            ${theme === 'dark'
              ? 'bg-slate-900/30 text-blue-400'
              : 'bg-gray-50 text-blue-600'
            }
          `}>
            <div className="text-center leading-tight font-semibold">
              <div>{currentTime.getHours().toString().padStart(2, '0')}</div>
              <div>{currentTime.getMinutes().toString().padStart(2, '0')}</div>
            </div>
            {/* Tooltip */}
            <div className={`
              absolute left-full ml-2 px-3 py-2 text-xs rounded-lg
              opacity-0 invisible group-hover:opacity-100 group-hover:visible
              transition-all duration-200 whitespace-nowrap z-50 border
              ${theme === 'dark'
                ? 'bg-slate-800 text-white border-slate-700'
                : 'bg-white text-gray-900 border-gray-200 shadow-lg'
              }
            `}>
              {currentTime.toLocaleTimeString('pt-BR')}
              <div className={`absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent ${
                theme === 'dark' ? 'border-r-slate-800' : 'border-r-white'
              }`}></div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #6366f1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2563eb, #4f46e5);
        }
      `}</style>
    </aside>
  )
}

export default Sidebar
