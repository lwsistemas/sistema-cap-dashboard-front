import { Link, useLocation } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'
import { useThemeStore } from '../../stores/themeStore'
import { useCompanyStore } from '../../stores/companyStore'
import { useState, useEffect } from 'react'
import httpService from '../../services/http.service'
import { API_ENDPOINTS } from '../../../config/api.config'
import { useAgentStatus } from '../../hooks/useAgentStatus'

const DynamicSidebar = () => {
  const location = useLocation()
  const user = useAuthStore((state) => state.user)
  const theme = useThemeStore((state) => state.theme)
  const company = useCompanyStore((state) => state.company)
  const getCompanyName = useCompanyStore((state) => state.getCompanyName)
  const getLogo = useCompanyStore((state) => state.getLogo)
  const getLogoSmall = useCompanyStore((state) => state.getLogoSmall)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [collapsedSections, setCollapsedSections] = useState({})
  const [sidebarExpanded, setSidebarExpanded] = useState(true)
  const [menuItems, setMenuItems] = useState([])
  const [userPermissions, setUserPermissions] = useState([])
  const [loading, setLoading] = useState(true)

  // Hook de status do agente
  const { status, loading: statusLoading, changeStatus } = useAgentStatus()

  // Debug: log quando status mudar
  useEffect(() => {
    console.log('📊 Status atual na sidebar:', status)
  }, [status])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await httpService.get(API_ENDPOINTS.MENU)
        console.log('Menu Response completo:', response)
        console.log('Menu Items:', response.data?.menu)
        console.log('Permissions:', response.data?.permissions)
        setMenuItems(response.data?.menu || [])
        setUserPermissions(response.data?.permissions || [])
      } catch (error) {
        console.error('Erro ao carregar menu:', error)
        // Fallback para menu básico
        setMenuItems([
          {
            id: 'dashboard',
            label: 'Dashboard',
            icon: 'dashboard',
            path: '/dashboard',
            permission: 'view_dashboard'
          }
        ])
      } finally {
        setLoading(false)
      }
    }
    fetchMenu()
  }, [])

  const toggleSection = (sectionId) => {
    setCollapsedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }))
  }

  const toggleSidebar = () => {
    setSidebarExpanded(prev => !prev)
    if (sidebarExpanded) {
      const allCollapsed = {}
      menuItems.forEach(item => {
        if (item.children) allCollapsed[item.id] = true
      })
      setCollapsedSections(allCollapsed)
    }
  }

  const hasPermission = (permission) => {
    if (!permission) return true
    // Se tem permissão wildcard (*), tem acesso a tudo
    if (userPermissions.includes('*')) return true
    return userPermissions.includes(permission)
  }

  const renderIcon = (iconName) => {
    const iconMap = {
      'dashboard': '📊', 'briefcase': '💼', 'users': '👥', 'user-tie': '👔',
      'user-check': '✅', 'list': '📋', 'user-plus': '➕', 'check-circle': '✔️',
      'alert-triangle': '⚠️', 'trash-2': '🗑️', 'git-branch': '🔀', 'filter': '🔽',
      'columns': '📊', 'trending-up': '📈', 'map': '🗺️', 'message-circle': '💬',
      'calendar': '📅', 'check-square': '☑️', 'clock': '⏰', 'file-text': '📄',
      'edit': '✏️', 'send': '📤', 'plus': '➕', 'file-signature': '📝',
      'refresh-cw': '🔄', 'dollar-sign': '💰', 'pie-chart': '📊', 'credit-card': '💳',
      'file-invoice': '🧾', 'arrow-down-circle': '⬇️', 'bar-chart': '📊', 'heart': '❤️',
      'activity': '📈', 'user-x': '❌', 'smile': '😊', 'bar-chart-2': '📊',
      'percent': '%', 'target': '🎯', 'settings': '⚙️', 'tag': '🏷️',
      'layers': '📚', 'shield': '🛡️', 'link': '🔗', 'cpu': '💻',
      'help-circle': '❓', 'archive': '📦'
    }
    return iconMap[iconName] || '📌'
  }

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
      {/* Logo Section */}
      <div className={`
        h-20 flex items-center justify-center border-b flex-shrink-0 relative overflow-hidden
        ${theme === 'dark'
          ? 'bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 border-blue-500/20'
          : 'bg-gradient-to-r from-white via-blue-50 to-white border-blue-200'
        }
      `}>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-blue-500/5 animate-pulse"></div>
        {sidebarExpanded ? (
          <h1 className={`text-2xl font-black tracking-tight relative z-10 ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            CAP<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">SYSTEM</span>
          </h1>
        ) : (
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-500/50 relative z-10">
            C
          </div>
        )}
      </div>

      {/* Company Logo & Name */}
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
              {getLogoSmall() ? (
                <img
                  src={getLogoSmall()}
                  alt={getCompanyName()}
                  className="w-12 h-12 rounded-xl shadow-lg shadow-blue-500/50 object-contain bg-white/5 p-1"
                />
              ) : (
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/50">
                  {getCompanyName().charAt(0)}
                </div>
              )}
              <div className={`absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 animate-pulse ${
                theme === 'dark' ? 'border-slate-900' : 'border-white'
              }`}></div>
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-bold truncate ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {getCompanyName()}
              </p>
              <p className={`text-xs truncate font-medium ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>
                {company?.address_city || 'Sistema'} • {company?.address_state || 'BR'}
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
            {getLogoSmall() ? (
              <img
                src={getLogoSmall()}
                alt={getCompanyName()}
                className="w-12 h-12 rounded-xl shadow-lg shadow-blue-500/50 object-contain bg-white/5 p-1"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/50">
                {getCompanyName().charAt(0)}
              </div>
            )}
            <div className={`absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 animate-pulse ${
              theme === 'dark' ? 'border-slate-900' : 'border-white'
            }`}></div>
          </div>
        </div>
      )}

      {/* Navigation Menu */}
      <nav className={`${sidebarExpanded ? 'p-3' : 'p-2'} overflow-y-auto flex-1 custom-scrollbar`}>
        {loading ? (
          <div className="flex items-center justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <div className="space-y-1">
            {menuItems.filter(item => hasPermission(item.permission)).map((item) => {
              const isCollapsed = collapsedSections[item.id]
              const hasActiveChild = item.children?.some(child =>
                location.pathname === child.path && hasPermission(child.permission)
              )
              const isDirectActive = item.path && location.pathname === item.path

              // Item sem children (link direto)
              if (!item.children) {
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm
                      transition-all duration-300 border
                      ${isDirectActive
                        ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-400 border-blue-500/30'
                        : theme === 'dark'
                          ? 'text-slate-400 hover:text-white hover:bg-slate-800/50 border-transparent'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 border-transparent'
                      }
                    `}
                  >
                    <span className="text-lg">{renderIcon(item.icon)}</span>
                    {sidebarExpanded && <span>{item.label}</span>}
                    {isDirectActive && sidebarExpanded && (
                      <div className="ml-auto w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    )}
                  </Link>
                )
              }

              // Item com children (seção expansível)
              return (
                <div key={item.id} className="mb-2">
                  {sidebarExpanded ? (
                    <>
                      {/* Section Header */}
                      <button
                        onClick={() => toggleSection(item.id)}
                        className={`
                          w-full flex items-center justify-between px-3 py-2.5 rounded-lg
                          text-xs font-bold uppercase tracking-wider transition-all duration-300
                          ${hasActiveChild
                            ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-400 border border-blue-500/30'
                            : theme === 'dark'
                              ? 'text-slate-400 hover:text-white hover:bg-slate-800/50 border border-transparent'
                              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 border border-transparent'
                          }
                        `}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-base">{renderIcon(item.icon)}</span>
                          <span>{item.label}</span>
                        </div>
                        <svg className={`w-4 h-4 transition-transform duration-300 ${isCollapsed ? '' : 'rotate-180'}`}
                          fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>

                      {/* Children Items */}
                      <div className={`
                        overflow-hidden transition-all duration-300
                        ${isCollapsed ? 'max-h-0 opacity-0' : 'max-h-[1000px] opacity-100 mt-1'}
                      `}>
                        <ul className="space-y-0.5 ml-2">
                          {item.children.filter(child => hasPermission(child.permission)).map((child) => {
                            const isActive = location.pathname === child.path
                            return (
                              <li key={child.id}>
                                <Link
                                  to={child.path}
                                  className={`
                                    flex items-center gap-3 px-4 py-2.5 rounded-lg
                                    font-medium text-sm transition-all duration-300 border-l-2
                                    ${isActive
                                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/30 border-l-blue-400 translate-x-1'
                                      : theme === 'dark'
                                        ? 'text-slate-300 hover:bg-slate-800/70 hover:text-white hover:translate-x-1 border-l-transparent hover:border-l-slate-600'
                                        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900 hover:translate-x-1 border-l-transparent hover:border-l-gray-300'
                                    }
                                  `}
                                >
                                  <span className={`text-xs ${isActive ? 'scale-125' : ''} transition-all duration-300`}>
                                    {renderIcon(child.icon)}
                                  </span>
                                  <span>{child.label}</span>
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
                    /* Collapsed Mode - Icon Only */
                    <div className="flex flex-col gap-1">
                      {item.children.filter(child => hasPermission(child.permission)).map((child) => {
                        const isActive = location.pathname === child.path
                        return (
                          <Link
                            key={child.id}
                            to={child.path}
                            title={child.label}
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
                            <span className="text-base">{renderIcon(child.icon)}</span>
                            {isActive && (
                              <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-400 rounded-full"></span>
                            )}
                            {/* Tooltip */}
                            <div className="absolute left-full ml-2 px-3 py-2 bg-slate-800 text-white text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 border border-slate-700">
                              {child.label}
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
        )}
      </nav>

      {/* Agent Status Control - Temporariamente liberado para todos */}
      {sidebarExpanded && (
        <div className={`p-3 border-t flex-shrink-0 ${theme === 'dark' ? 'bg-slate-900/50 border-slate-700/50' : 'bg-gray-50 border-gray-200'}`}>
          <div className="space-y-2">
            <div className="flex items-center justify-between mb-2">
              <p className={`text-xs font-bold uppercase ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
                Meu Status
              </p>
              <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md ${
                status === 'available' ? 'bg-green-500/20' :
                status === 'busy' ? 'bg-yellow-500/20' :
                status === 'away' ? 'bg-orange-500/20' :
                'bg-gray-500/20'
              }`}>
                <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                  status === 'available' ? 'bg-green-500' :
                  status === 'busy' ? 'bg-yellow-500' :
                  status === 'away' ? 'bg-orange-500' :
                  'bg-gray-500'
                }`}></div>
                <span className={`text-xs font-bold ${
                  status === 'available' ? 'text-green-600' :
                  status === 'busy' ? 'text-yellow-600' :
                  status === 'away' ? 'text-orange-600' :
                  'text-gray-600'
                }`}>
                  {status === 'available' ? 'Disponível' :
                   status === 'busy' ? 'Ocupado' :
                   status === 'away' ? 'Ausente' :
                   'Offline'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1">
              <button
                onClick={() => changeStatus('available')}
                disabled={statusLoading}
                className={`p-2 rounded-lg text-xs font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                  status === 'available'
                    ? 'bg-green-500 text-white'
                    : theme === 'dark'
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-400'
                    : 'bg-white hover:bg-gray-100 text-gray-600'
                }`}
              >
                🟢
              </button>

              <button
                onClick={() => changeStatus('away')}
                disabled={statusLoading}
                className={`p-2 rounded-lg text-xs font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                  status === 'away'
                    ? 'bg-orange-500 text-white'
                    : theme === 'dark'
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-400'
                    : 'bg-white hover:bg-gray-100 text-gray-600'
                }`}
              >
                🟠
              </button>

              <button
                onClick={() => changeStatus('offline')}
                disabled={statusLoading}
                className={`p-2 rounded-lg text-xs font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                  status === 'offline'
                    ? 'bg-gray-500 text-white'
                    : theme === 'dark'
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-400'
                    : 'bg-white hover:bg-gray-100 text-gray-600'
                }`}
              >
                ⚫
              </button>
            </div>

            {/* Heartbeat indicator */}
            {['available', 'busy', 'away'].includes(status) && (
              <div className="flex items-center justify-center gap-1 mt-1">
                <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse"></div>
                <p className={`text-xs ${theme === 'dark' ? 'text-slate-500' : 'text-gray-500'}`}>
                  Online
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      {sidebarExpanded ? (
        <div className={`
          p-4 border-t flex-shrink-0 space-y-2
          ${theme === 'dark'
            ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-slate-700/50'
            : 'bg-gradient-to-br from-white via-gray-50 to-white border-gray-200'
          }
        `}>
          <div className={`flex items-center justify-between text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
            <span className="font-medium">Sistema Online</span>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-500 font-bold">100%</span>
            </div>
          </div>
          <div className={`text-xs font-mono ${theme === 'dark' ? 'text-slate-500' : 'text-gray-500'}`}>
            {currentTime.toLocaleTimeString('pt-BR')}
          </div>
          <button
            onClick={toggleSidebar}
            className={`w-full py-2 rounded-lg text-xs font-semibold transition-all duration-300 ${
              theme === 'dark'
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}
          >
            ← Recolher
          </button>
        </div>
      ) : (
        <div className={`p-2 border-t flex-shrink-0 ${theme === 'dark' ? 'border-slate-700/50' : 'border-gray-200'}`}>
          <button
            onClick={toggleSidebar}
            className={`w-full h-12 rounded-lg flex items-center justify-center transition-all duration-300 ${
              theme === 'dark'
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}
          >
            →
          </button>
        </div>
      )}
    </aside>
  )
}

export default DynamicSidebar
