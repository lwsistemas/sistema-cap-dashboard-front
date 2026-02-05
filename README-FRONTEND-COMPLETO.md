# CAP System - Documentação Completa do Frontend

## Índice

1. [Visão Geral](#visão-geral)
2. [Arquitetura](#arquitetura)
3. [Estrutura de Diretórios](#estrutura-de-diretórios)
4. [Tecnologias](#tecnologias)
5. [Domains (Módulos de Negócio)](#domains-módulos-de-negócio)
6. [Shared (Código Compartilhado)](#shared-código-compartilhado)
7. [Sistema de Status do Agente](#sistema-de-status-do-agente)
8. [Sistema de Notificação de Leads](#sistema-de-notificação-de-leads)
9. [Stores (Zustand)](#stores-zustand)
10. [Services](#services)
11. [Roteamento](#roteamento)
12. [Fluxos Principais](#fluxos-principais)
13. [Configuração e Execução](#configuração-e-execução)

---

## Visão Geral

**CAP System (Customer Acquisition Platform)** é uma plataforma completa de gestão de clientes e leads desenvolvida com **React 18 + Vite**.

### Principais Funcionalidades

- **Dashboard Analytics**: Métricas e KPIs em tempo real
- **Gestão de Leads**: Recepção automática com notificação visual explosiva
- **Status do Agente**: Sistema Redis-based com heartbeat a cada 60s
- **Widget de Atendimento**: Timer flutuante e arrastável
- **Multi-tenant**: Suporte a múltiplas empresas
- **RBAC**: Controle de acesso por roles (Admin, Manager, Agent)
- **Gestão de Campanhas**: Criação e monitoramento de campanhas
- **Gestão de Times**: Organização de agentes em equipes
- **Financeiro**: Controle de comissões e pagamentos

---

## Arquitetura

### Padrão Arquitetural

**Domain-Driven Design (DDD)** com separação clara de responsabilidades:

```
sistema-cap-dashboard/
├── src/
│   ├── domains/        # Módulos de domínio (10 domínios)
│   ├── shared/         # Código compartilhado
│   ├── routes/         # Configuração de rotas
│   ├── config/         # Configurações
│   ├── App.jsx         # Root component
│   └── main.jsx        # Entry point
```

### Princípios Aplicados

1. **Domain-Driven Design**: Cada domínio tem views, services e lógica própria
2. **Separation of Concerns**: Components, hooks, services e stores separados
3. **Single Responsibility**: Um arquivo, uma responsabilidade
4. **Global State Management**: Zustand para estado global
5. **Service Layer**: Toda comunicação com backend via services

---

## Estrutura de Diretórios

```
sistema-cap-dashboard/
│
├── public/                           # Assets estáticos
│   └── vite.svg
│
├── src/
│   ├── main.jsx                      # Entry point (ReactDOM.render)
│   ├── App.jsx                       # Root component (Router + Providers)
│   ├── index.css                     # Global styles + Tailwind
│   ├── App.css                       # App-specific styles
│   │
│   ├── config/                       # Configurações
│   │   └── api.config.js             # URLs e endpoints
│   │
│   ├── routes/                       # Configuração de rotas
│   │   └── index.jsx                 # React Router setup
│   │
│   ├── domains/                      # 🎯 MÓDULOS DE NEGÓCIO (10 domínios)
│   │   │
│   │   ├── agents/                   # Gestão de Agentes
│   │   │   ├── Agents.page.jsx       # Página principal
│   │   │   ├── agents.service.js     # CRUD de agentes
│   │   │   ├── agentStatus.service.js # Redis status API
│   │   │   ├── components/           # Componentes específicos
│   │   │   ├── hooks/                # Hooks específicos
│   │   │   ├── services/             # Services específicos
│   │   │   └── utils/                # Utilitários
│   │   │
│   │   ├── auth/                     # Autenticação
│   │   │   ├── Login.page.jsx        # Página de login
│   │   │   ├── ForgotPassword.page.jsx
│   │   │   ├── auth.service.js       # Login/logout API
│   │   │   ├── components/           # LoginForm, etc
│   │   │   ├── hooks/                # useAuth
│   │   │   ├── services/
│   │   │   │   └── auth.service.js
│   │   │   └── utils/
│   │   │
│   │   ├── brands/                   # Gestão de Marcas
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── utils/
│   │   │
│   │   ├── captures/                 # Capturas/Formulários
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── utils/
│   │   │
│   │   ├── clients/                  # Gestão de Clientes/Leads
│   │   │   ├── Clients.page.jsx      # Lista de clientes
│   │   │   ├── clients.service.js    # CRUD + acceptLead/rejectLead
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── utils/
│   │   │
│   │   ├── dashboard/                # Dashboard Principal
│   │   │   ├── Dashboard.page.jsx    # Dashboard com métricas
│   │   │   ├── dashboard.service.js  # APIs de métricas
│   │   │   ├── components/           # Cards, gráficos, etc
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   │   └── dashboard.service.js
│   │   │   └── utils/
│   │   │
│   │   ├── financial/                # Gestão Financeira
│   │   │   ├── Financial.page.jsx    # Página financeiro
│   │   │   ├── financial.service.js  # APIs financeiras
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── utils/
│   │   │
│   │   ├── history/                  # Histórico de Atividades
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── utils/
│   │   │
│   │   ├── managers/                 # Gestão de Gerentes
│   │   │   ├── Managers.page.jsx
│   │   │   ├── managers.service.js
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── utils/
│   │   │
│   │   ├── platforms/                # Plataformas de Integração
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── utils/
│   │   │
│   │   ├── public/                   # Páginas Públicas
│   │   │   ├── Landing.page.jsx      # Landing page
│   │   │   ├── FirstAccess.page.jsx  # Primeiro acesso
│   │   │   └── NotFound.page.jsx     # 404
│   │   │
│   │   ├── support/                  # Suporte/Tickets
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── utils/
│   │   │
│   │   ├── system/                   # Configurações do Sistema
│   │   │   ├── Company.page.jsx      # Dados da empresa
│   │   │   └── company.service.js
│   │   │
│   │   ├── teams/                    # Gestão de Times
│   │   │   ├── Teams.page.jsx
│   │   │   ├── teams.service.js
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── utils/
│   │   │
│   │   └── whitelist/                # Whitelist de IPs
│   │       ├── components/
│   │       ├── hooks/
│   │       ├── services/
│   │       └── utils/
│   │
│   └── shared/                       # 🔧 CÓDIGO COMPARTILHADO
│       │
│       ├── components/               # Componentes reutilizáveis
│       │   │
│       │   ├── Layout/               # Layout principal
│       │   │   ├── MainLayout.jsx    # Layout com Outlet + Lead System
│       │   │   ├── DynamicSidebar.jsx # Sidebar com status control
│       │   │   └── Sidebar.jsx       # Sidebar base
│       │   │
│       │   ├── LeadNotification/     # Sistema de Notificação de Leads
│       │   │   ├── LeadNotificationOverlay.jsx  # Overlay "BUM!"
│       │   │   └── LeadWidget.jsx    # Widget flutuante com timer
│       │   │
│       │   ├── AgentStatus/          # Controle de Status
│       │   │   └── AgentStatusControl.jsx
│       │   │
│       │   ├── Notification/         # Sistema de Notificações
│       │   │   ├── Toast.jsx
│       │   │   ├── ToastContainer.jsx
│       │   │   └── ConfirmDialog.jsx
│       │   │
│       │   ├── UI/                   # Componentes de UI base
│       │   │   ├── Button.jsx
│       │   │   ├── Card.jsx
│       │   │   ├── Input.jsx
│       │   │   └── Table.jsx
│       │   │
│       │   └── CompanyProvider.jsx   # Context provider de empresa
│       │
│       ├── hooks/                    # 🎣 Hooks Customizados
│       │   ├── useAgentStatus.js     # Status + Heartbeat (60s)
│       │   ├── useLeadNotification.js # Polling (30s) + Lead actions
│       │   └── useToast.js           # Toast notifications
│       │
│       ├── stores/                   # 🗃️ Zustand Stores (Global State)
│       │   ├── agentStatusStore.js   # Status do agente (Redis)
│       │   ├── authStore.js          # Autenticação
│       │   ├── companyStore.js       # Empresa atual
│       │   └── themeStore.js         # Tema (light/dark)
│       │
│       ├── services/                 # 🌐 Services de Infraestrutura
│       │   ├── http.service.js       # Axios + Interceptors
│       │   └── websocket.service.js  # WebSocket client
│       │
│       ├── types/                    # TypeScript types (futuro)
│       │
│       └── utils/                    # Utilitários gerais
│
├── .env                              # Variáveis de ambiente (não commitado)
├── .env.example                      # Exemplo de .env
├── package.json                      # Dependências
├── vite.config.js                    # Configuração do Vite
├── postcss.config.js                 # Configuração do PostCSS
├── eslint.config.js                  # Configuração do ESLint
└── README.md                         # README principal
```

---

## Tecnologias

### Core

- **React 18.3.1**: Biblioteca de UI
- **Vite 6.0.11**: Build tool e dev server ultra-rápido
- **React Router DOM 7.1.4**: Roteamento SPA
- **Zustand 5.0.3**: State management global (leve e performático)

### HTTP & API

- **Axios 1.7.9**: Cliente HTTP com interceptors
- **WebSocket**: Real-time communication (em implementação)

### Estilização

- **Tailwind CSS 4.1.0**: Framework CSS utility-first
- **PostCSS**: Processador CSS
- **Autoprefixer**: Prefixos automáticos

### Desenvolvimento

- **ESLint 9.18.0**: Linter de código
- **Vite Plugin React**: HMR com React Refresh

---

## Domains (Módulos de Negócio)

### 1. Agents (`domains/agents/`)

**Responsabilidade**: Gestão completa de agentes do sistema.

#### Arquivos Principais

- **Agents.page.jsx**: Lista de agentes com filtros e ações
- **agents.service.js**: CRUD de agentes
- **agentStatus.service.js**: API Redis de status

#### agentStatus.service.js - Endpoints Redis

```javascript
import httpService from '../../shared/services/http.service'

const AgentStatusService = {
  // Alterar status (available, busy, away, offline)
  setStatus: async (status, metadata = {}) => {
    const response = await httpService.post('/agents/status', {
      status,
      metadata
    })
    return response.data
  },

  // Enviar heartbeat (mantém agente online)
  sendHeartbeat: async () => {
    const response = await httpService.post('/agents/status/heartbeat')
    return response.data
  },

  // Buscar status atual
  getMyStatus: async () => {
    const response = await httpService.get('/agents/status/me')
    return response.data
  },

  // Iniciar chamada/atendimento
  startCall: async (callId, clientId) => {
    const response = await httpService.post('/agents/call/start', {
      callId,
      clientId
    })
    return response.data
  },

  // Encerrar chamada
  endCall: async () => {
    const response = await httpService.post('/agents/call/end')
    return response.data
  }
}

export default AgentStatusService
```

#### agents.service.js - CRUD

```javascript
const AgentsService = {
  list: async (filters = {}) => {
    const response = await httpService.get('/agents', { params: filters })
    return response.data
  },

  getById: async (id) => {
    const response = await httpService.get(`/agents/${id}`)
    return response.data
  },

  create: async (data) => {
    const response = await httpService.post('/agents', data)
    return response.data
  },

  update: async (id, data) => {
    const response = await httpService.put(`/agents/${id}`, data)
    return response.data
  },

  delete: async (id) => {
    const response = await httpService.delete(`/agents/${id}`)
    return response.data
  }
}
```

**Localização**: `src/domains/agents/`

---

### 2. Auth (`domains/auth/`)

**Responsabilidade**: Autenticação e gerenciamento de sessão.

#### Arquivos Principais

- **Login.page.jsx**: Página de login
- **ForgotPassword.page.jsx**: Recuperação de senha
- **auth.service.js**: APIs de autenticação

#### auth.service.js

```javascript
const AuthService = {
  // Login
  login: async (email, password, companyId = null) => {
    const response = await httpService.post('/auth/login', {
      email,
      password,
      company_id: companyId
    })
    return response.data
  },

  // Logout
  logout: async () => {
    const response = await httpService.post('/auth/logout')
    return response.data
  },

  // Refresh token
  refreshToken: async () => {
    const response = await httpService.post('/auth/refresh')
    return response.data
  },

  // Esqueci senha
  forgotPassword: async (email) => {
    const response = await httpService.post('/auth/forgot-password', { email })
    return response.data
  },

  // Reset senha
  resetPassword: async (token, newPassword) => {
    const response = await httpService.post('/auth/reset-password', {
      token,
      password: newPassword
    })
    return response.data
  }
}
```

**Localização**: `src/domains/auth/`

---

### 3. Clients (`domains/clients/`)

**Responsabilidade**: Gestão de clientes e leads.

#### Arquivos Principais

- **Clients.page.jsx**: Lista de clientes/leads
- **clients.service.js**: CRUD + ações de leads

#### clients.service.js

```javascript
const ClientsService = {
  // CRUD básico
  list: async (filters = {}) => {
    const response = await httpService.get('/clients', { params: filters })
    return response.data
  },

  getById: async (id) => {
    const response = await httpService.get(`/clients/${id}`)
    return response.data
  },

  create: async (data) => {
    const response = await httpService.post('/clients', data)
    return response.data
  },

  update: async (id, data) => {
    const response = await httpService.put(`/clients/${id}`, data)
    return response.data
  },

  delete: async (id) => {
    const response = await httpService.delete(`/clients/${id}`)
    return response.data
  },

  // 🎯 AÇÕES DE LEADS (IMPORTANTES!)

  // Aceitar lead
  acceptLead: async (id) => {
    const response = await httpService.post(`/clients/${id}/accept`)
    return response.data
  },

  // Rejeitar lead
  rejectLead: async (id, reason = null) => {
    const response = await httpService.post(`/clients/${id}/reject`, {
      reason
    })
    return response.data
  },

  // Histórico do cliente
  getHistory: async (id) => {
    const response = await httpService.get(`/clients/${id}/history`)
    return response.data
  }
}
```

**Localização**: `src/domains/clients/`

---

### 4. Dashboard (`domains/dashboard/`)

**Responsabilidade**: Dashboard principal com métricas e KPIs.

#### Arquivos Principais

- **Dashboard.page.jsx**: Página do dashboard
- **dashboard.service.js**: APIs de métricas
- **components/**: Cards, gráficos, widgets

#### dashboard.service.js

```javascript
const DashboardService = {
  // Estatísticas gerais
  getStats: async (filters = {}) => {
    const response = await httpService.get('/dashboard/stats', {
      params: filters
    })
    return response.data
  },

  // Atividades recentes
  getRecentActivity: async (limit = 10) => {
    const response = await httpService.get('/dashboard/activity', {
      params: { limit }
    })
    return response.data
  },

  // Dados para gráficos
  getChartData: async (type, period = '30d') => {
    const response = await httpService.get(`/dashboard/chart/${type}`, {
      params: { period }
    })
    return response.data
  }
}
```

**Localização**: `src/domains/dashboard/`

---

### 5. Financial (`domains/financial/`)

**Responsabilidade**: Gestão financeira, comissões e pagamentos.

#### Arquivos Principais

- **Financial.page.jsx**: Página financeira
- **financial.service.js**: APIs financeiras

**Localização**: `src/domains/financial/`

---

### 6. Managers (`domains/managers/`)

**Responsabilidade**: Gestão de gerentes.

#### Arquivos Principais

- **Managers.page.jsx**: Lista de gerentes
- **managers.service.js**: CRUD de gerentes

**Localização**: `src/domains/managers/`

---

### 7. Teams (`domains/teams/`)

**Responsabilidade**: Gestão de times de agentes.

#### Arquivos Principais

- **Teams.page.jsx**: Lista de times
- **teams.service.js**: CRUD de times

**Localização**: `src/domains/teams/`

---

### 8. System (`domains/system/`)

**Responsabilidade**: Configurações do sistema e empresa.

#### Arquivos Principais

- **Company.page.jsx**: Dados da empresa
- **company.service.js**: APIs de empresa

**Localização**: `src/domains/system/`

---

### 9. Outros Domínios

- **brands/** - Gestão de marcas
- **captures/** - Formulários de captura
- **history/** - Histórico de atividades
- **platforms/** - Integrações com plataformas
- **public/** - Páginas públicas (Landing, 404)
- **support/** - Sistema de suporte/tickets
- **whitelist/** - Whitelist de IPs

---

## Shared (Código Compartilhado)

### Components

#### Layout/MainLayout.jsx

**Responsabilidade**: Layout principal da aplicação com integração do sistema de leads.

```javascript
import { Outlet } from 'react-router-dom'
import DynamicSidebar from './DynamicSidebar'
import { useLeadNotification } from '../../hooks/useLeadNotification'
import LeadNotificationOverlay from '../LeadNotification/LeadNotificationOverlay'
import LeadWidget from '../LeadNotification/LeadWidget'

const MainLayout = () => {
  // Hook de notificação de leads
  const {
    pendingLead,      // Lead aguardando ação
    activeLead,       // Lead em atendimento
    acceptLead,       // Aceitar lead
    rejectLead,       // Rejeitar lead
    viewLeadDetails,  // Ver detalhes
    endAttendance,    // Encerrar atendimento
    closeWidget       // Fechar widget
  } = useLeadNotification()

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <DynamicSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar aqui se necessário */}

        <main className="flex-1 overflow-y-auto p-6">
          <Outlet /> {/* Renderiza as rotas filhas */}
        </main>
      </div>

      {/* 💥 Lead Notification Overlay (aparece quando tem pendingLead) */}
      {pendingLead && (
        <LeadNotificationOverlay
          lead={pendingLead}
          onAccept={acceptLead}
          onReject={rejectLead}
          onViewDetails={viewLeadDetails}
        />
      )}

      {/* 🎯 Lead Widget (aparece quando tem activeLead) */}
      {activeLead && (
        <LeadWidget
          lead={activeLead}
          onClose={closeWidget}
          onEndCall={endAttendance}
        />
      )}
    </div>
  )
}

export default MainLayout
```

**Localização**: `src/shared/components/Layout/MainLayout.jsx`

---

#### Layout/DynamicSidebar.jsx

**Responsabilidade**: Sidebar com navegação e controle de status do agente.

```javascript
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAgentStatus } from '../../hooks/useAgentStatus'
import { useAuthStore } from '../../stores/authStore'

const DynamicSidebar = () => {
  const [sidebarExpanded, setSidebarExpanded] = useState(true)
  const location = useLocation()

  // Hook de status do agente
  const { status, changeStatus, statusLoading } = useAgentStatus()

  // Usuário atual
  const user = useAuthStore((state) => state.user)
  const isAgent = user?.role === 'agent'

  // Menu items
  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/clients', label: 'Clientes', icon: '👥' },
    { path: '/agents', label: 'Agentes', icon: '👤', roles: ['admin', 'manager'] },
    { path: '/teams', label: 'Times', icon: '🏢', roles: ['admin', 'manager'] },
    { path: '/managers', label: 'Gerentes', icon: '👔', roles: ['admin'] },
    { path: '/financial', label: 'Financeiro', icon: '💰', roles: ['admin', 'manager'] },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <aside
      className={`${
        sidebarExpanded ? 'w-64' : 'w-20'
      } bg-white border-r border-gray-200 transition-all duration-300 flex flex-col`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        {sidebarExpanded && (
          <h1 className="text-xl font-bold text-blue-600">CAP System</h1>
        )}
        <button
          onClick={() => setSidebarExpanded(!sidebarExpanded)}
          className="text-gray-500 hover:text-gray-700"
        >
          {sidebarExpanded ? '◀' : '▶'}
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-2">
          {menuItems
            .filter((item) => !item.roles || item.roles.includes(user?.role))
            .map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive(item.path)
                      ? 'bg-blue-50 text-blue-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  {sidebarExpanded && <span>{item.label}</span>}
                </Link>
              </li>
            ))}
        </ul>
      </nav>

      {/* 🎯 STATUS CONTROL (apenas para agentes) */}
      {isAgent && sidebarExpanded && (
        <div className="p-3 border-t border-gray-200 flex-shrink-0">
          <p className="text-xs text-gray-500 mb-2">
            Meu Status:{' '}
            <span className="font-semibold">
              {status === 'available' && '🟢 Disponível'}
              {status === 'away' && '🟠 Ausente'}
              {status === 'busy' && '🔴 Ocupado'}
              {status === 'offline' && '⚫ Offline'}
            </span>
          </p>

          {/* Botões de Status */}
          <div className="grid grid-cols-3 gap-1 mb-2">
            <button
              onClick={() => changeStatus('available')}
              disabled={statusLoading}
              className={`p-2 rounded-lg text-2xl transition-all ${
                status === 'available'
                  ? 'bg-green-500 text-white scale-110'
                  : 'bg-gray-100 hover:bg-gray-200'
              } ${statusLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              title="Disponível"
            >
              🟢
            </button>
            <button
              onClick={() => changeStatus('away')}
              disabled={statusLoading}
              className={`p-2 rounded-lg text-2xl transition-all ${
                status === 'away'
                  ? 'bg-orange-500 text-white scale-110'
                  : 'bg-gray-100 hover:bg-gray-200'
              } ${statusLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              title="Ausente"
            >
              🟠
            </button>
            <button
              onClick={() => changeStatus('busy')}
              disabled={statusLoading}
              className={`p-2 rounded-lg text-2xl transition-all ${
                status === 'busy'
                  ? 'bg-red-500 text-white scale-110'
                  : 'bg-gray-100 hover:bg-gray-200'
              } ${statusLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              title="Ocupado"
            >
              🔴
            </button>
          </div>

          {/* Botão Offline */}
          <button
            onClick={() => changeStatus('offline')}
            disabled={statusLoading}
            className={`w-full p-2 rounded-lg transition-all ${
              status === 'offline'
                ? 'bg-gray-800 text-white'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            } ${statusLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            ⚫ Offline
          </button>
        </div>
      )}
    </aside>
  )
}

export default DynamicSidebar
```

**Localização**: `src/shared/components/Layout/DynamicSidebar.jsx`

---

#### LeadNotification/LeadNotificationOverlay.jsx

**Responsabilidade**: Overlay explosivo que aparece quando novo lead chega.

```javascript
import { createPortal } from 'react-dom'

const LeadNotificationOverlay = ({ lead, onAccept, onReject, onViewDetails }) => {
  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center animate-fadeIn">
      {/* 💥 BUM Effect - Radial Gradient */}
      <div
        className="absolute inset-0 transition-all duration-500"
        style={{
          background:
            'radial-gradient(circle, rgba(59, 130, 246, 0.5) 0%, transparent 70%)',
          animation: 'pulse 2s ease-in-out infinite'
        }}
      ></div>

      {/* Lead Data Card */}
      <div className="relative max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8 mx-4 animate-scaleIn">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 animate-bounce">
            <span className="text-5xl">💥</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-black text-center text-gray-800 mb-2">
          NOVO LEAD!
        </h1>
        <p className="text-center text-gray-500 mb-6">
          Um novo cliente está aguardando seu atendimento
        </p>

        {/* Lead Info */}
        <div className="bg-gray-50 rounded-lg p-6 space-y-3 mb-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl">👤</span>
            <div>
              <p className="text-xs text-gray-500">Nome Completo</p>
              <p className="font-semibold text-lg">{lead.full_name || 'N/A'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl">📞</span>
            <div>
              <p className="text-xs text-gray-500">Telefone</p>
              <p className="font-semibold text-lg">{lead.phone || 'N/A'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl">📧</span>
            <div>
              <p className="text-xs text-gray-500">Email</p>
              <p className="font-semibold text-lg">{lead.email || 'N/A'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl">🎯</span>
            <div>
              <p className="text-xs text-gray-500">Origem</p>
              <p className="font-semibold text-lg">{lead.source || 'N/A'}</p>
            </div>
          </div>

          {lead.campaign_name && (
            <div className="flex items-center gap-3">
              <span className="text-2xl">📊</span>
              <div>
                <p className="text-xs text-gray-500">Campanha</p>
                <p className="font-semibold text-lg">{lead.campaign_name}</p>
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => onReject(lead)}
            className="bg-red-500 hover:bg-red-600 text-white py-3 px-4 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <span>❌</span>
            <span>Recusar</span>
          </button>

          <button
            onClick={() => onViewDetails(lead)}
            className="bg-gray-500 hover:bg-gray-600 text-white py-3 px-4 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <span>👁️</span>
            <span>Detalhes</span>
          </button>

          <button
            onClick={() => onAccept(lead)}
            className="bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <span>✅</span>
            <span>Aceitar</span>
          </button>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-4">
          Lead ID: {lead.id} • Recebido agora
        </p>
      </div>
    </div>,
    document.body
  )
}

export default LeadNotificationOverlay
```

**Localização**: `src/shared/components/LeadNotification/LeadNotificationOverlay.jsx`

---

#### LeadNotification/LeadWidget.jsx

**Responsabilidade**: Widget flutuante arrastável com timer de atendimento.

```javascript
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const LeadWidget = ({ lead, onClose, onEndCall }) => {
  const navigate = useNavigate()

  // Timer
  const [elapsedTime, setElapsedTime] = useState(0)

  // Minimizar
  const [isMinimized, setIsMinimized] = useState(false)

  // Drag & Drop
  const [position, setPosition] = useState({
    x: window.innerWidth - 420,
    y: 100
  })
  const [isDragging, setIsDragging] = useState(false)
  const dragRef = useRef({ startX: 0, startY: 0 })

  // Timer - incrementa a cada segundo
  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedTime((prev) => prev + 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  // Formatar tempo HH:MM:SS
  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    return `${h.toString().padStart(2, '0')}:${m
      .toString()
      .padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  // Drag Handlers
  const handleMouseDown = (e) => {
    setIsDragging(true)
    dragRef.current = {
      startX: e.clientX - position.x,
      startY: e.clientY - position.y
    }
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return

    setPosition({
      x: e.clientX - dragRef.current.startX,
      y: e.clientY - dragRef.current.startY
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)

      return () => {
        window.removeEventListener('mousemove', handleMouseMove)
        window.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging])

  return (
    <div
      className="fixed z-[9998] bg-white rounded-xl shadow-2xl border-2 border-blue-500"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: isMinimized ? '200px' : '400px'
      }}
    >
      {/* Header - Draggable */}
      <div
        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-t-xl cursor-move"
        onMouseDown={handleMouseDown}
      >
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-sm">
            {isMinimized ? '🎯 Atendimento' : '🎯 Atendimento em Andamento'}
          </h3>
          <div className="flex gap-2">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="hover:bg-white/20 px-2 py-1 rounded"
            >
              {isMinimized ? '⬆️' : '⬇️'}
            </button>
            <button
              onClick={onClose}
              className="hover:bg-white/20 px-2 py-1 rounded"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {!isMinimized && (
        <div className="p-4">
          {/* Timer */}
          <div className="text-center mb-4">
            <p className="text-xs text-gray-500 mb-1">Tempo de Atendimento</p>
            <p className="text-4xl font-black text-blue-600">
              {formatTime(elapsedTime)}
            </p>
          </div>

          {/* Lead Info */}
          <div className="bg-gray-50 rounded-lg p-3 space-y-2 mb-4">
            <div>
              <p className="text-xs text-gray-500">Cliente</p>
              <p className="font-semibold">{lead.full_name || 'N/A'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Telefone</p>
              <p className="font-semibold">{lead.phone || 'N/A'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Email</p>
              <p className="font-semibold text-sm">{lead.email || 'N/A'}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2">
            <button
              onClick={() => navigate(`/clients/${lead.id}`)}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
            >
              <span>📋</span>
              <span>Ver Detalhes Completos</span>
            </button>

            <button
              onClick={() => onEndCall()}
              className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
            >
              <span>🔚</span>
              <span>Encerrar Atendimento</span>
            </button>
          </div>
        </div>
      )}

      {/* Minimized View */}
      {isMinimized && (
        <div className="p-3 text-center">
          <p className="text-2xl font-black text-blue-600">
            {formatTime(elapsedTime)}
          </p>
        </div>
      )}
    </div>
  )
}

export default LeadWidget
```

**Localização**: `src/shared/components/LeadNotification/LeadWidget.jsx`

---

## Sistema de Status do Agente

### Arquitetura

```
┌───────────────────────────────────────────────────────────┐
│                    DynamicSidebar                         │
│  Botões de Status (🟢🟠🔴⚫)                              │
│  onClick → changeStatus('available')                      │
└───────────────────────────────────────────────────────────┘
                          ↓
┌───────────────────────────────────────────────────────────┐
│                 useAgentStatus Hook                       │
│  • changeStatus() - Optimistic Update                    │
│  • startHeartbeat() - 60s intervals                      │
│  • startCall() / endCall()                               │
└───────────────────────────────────────────────────────────┘
                          ↓
┌───────────────────────────────────────────────────────────┐
│              agentStatusStore (Zustand)                   │
│  status: 'available' | 'busy' | 'away' | 'offline'       │
│  currentCallId: string | null                            │
│  Persistido em localStorage                              │
└───────────────────────────────────────────────────────────┘
                          ↓
┌───────────────────────────────────────────────────────────┐
│              AgentStatusService                           │
│  POST /agents/status                                     │
│  POST /agents/status/heartbeat                          │
│  POST /agents/call/start                                │
│  POST /agents/call/end                                  │
└───────────────────────────────────────────────────────────┘
                          ↓
┌───────────────────────────────────────────────────────────┐
│                Backend (Redis)                            │
└───────────────────────────────────────────────────────────┘
```

### Hook: useAgentStatus.js

**Localização**: `src/shared/hooks/useAgentStatus.js`

```javascript
import { useState, useEffect, useCallback, useRef } from 'react'
import { useAuthStore } from '../stores/authStore'
import { useAgentStatusStore } from '../stores/agentStatusStore'
import AgentStatusService from '../../domains/agents/agentStatus.service'

export const useAgentStatus = () => {
  // Global state (Zustand)
  const status = useAgentStatusStore((state) => state.status)
  const setStatusGlobal = useAgentStatusStore((state) => state.setStatus)
  const setCurrentCall = useAgentStatusStore((state) => state.setCurrentCall)
  const clearCurrentCall = useAgentStatusStore((state) => state.clearCurrentCall)

  // Local state
  const [statusLoading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Auth
  const user = useAuthStore((state) => state.user)
  const isAgent = user?.role === 'agent'

  // Refs para prevenção de duplicação
  const heartbeatIntervalRef = useRef(null)
  const isHeartbeatRunningRef = useRef(false)

  // 1. Alterar Status (Optimistic Update)
  const changeStatus = useCallback(
    async (newStatus, metadata = {}) => {
      try {
        setLoading(true)
        setError(null)

        // Optimistic update - UI atualiza IMEDIATAMENTE
        setStatusGlobal(newStatus)

        // Chama API
        const response = await AgentStatusService.setStatus(newStatus, metadata)
        console.log('✅ Status alterado com sucesso:', response)

        return true
      } catch (err) {
        console.error('❌ Erro ao alterar status:', err)
        setError(err.message)
        // Rollback em caso de erro
        setStatusGlobal('offline')
        return false
      } finally {
        setLoading(false)
      }
    },
    [setStatusGlobal]
  )

  // 2. Enviar Heartbeat
  const sendHeartbeat = useCallback(async () => {
    try {
      await AgentStatusService.sendHeartbeat()
      console.log('💓 Heartbeat enviado')
    } catch (err) {
      console.error('❌ Erro no heartbeat:', err)
    }
  }, [])

  // 3. Iniciar Heartbeat (60s intervals)
  const startHeartbeat = useCallback(() => {
    // Prevenir duplicação
    if (isHeartbeatRunningRef.current) {
      console.log('⚠️ Heartbeat já está rodando')
      return
    }

    console.log('🚀 Iniciando heartbeat (60s intervals)')
    isHeartbeatRunningRef.current = true

    // Envia imediatamente
    sendHeartbeat()

    // Depois a cada 60s
    heartbeatIntervalRef.current = setInterval(() => {
      sendHeartbeat()
    }, 60000) // 60 segundos
  }, [sendHeartbeat])

  // 4. Parar Heartbeat
  const stopHeartbeat = useCallback(() => {
    if (heartbeatIntervalRef.current) {
      clearInterval(heartbeatIntervalRef.current)
      heartbeatIntervalRef.current = null
      isHeartbeatRunningRef.current = false
      console.log('🛑 Heartbeat parado')
    }
  }, [])

  // 5. Refresh Status (busca status atual)
  const refreshStatus = useCallback(async () => {
    // Rodar apenas uma vez por sessão
    const hasRefreshed = sessionStorage.getItem('agent-status-refreshed')
    if (hasRefreshed) {
      console.log('⚠️ Status já foi carregado nesta sessão')
      return
    }

    try {
      console.log('🔄 Buscando status atual...')
      const response = await AgentStatusService.getMyStatus()
      if (response.status) {
        setStatusGlobal(response.status)
        console.log('✅ Status carregado:', response.status)
      }
      sessionStorage.setItem('agent-status-refreshed', 'true')
    } catch (err) {
      console.error('❌ Erro ao buscar status:', err)
    }
  }, [setStatusGlobal])

  // 6. Iniciar Chamada
  const startCall = useCallback(
    async (clientId) => {
      try {
        const callId = `call-${Date.now()}`
        await AgentStatusService.startCall(callId, clientId)
        setCurrentCall(callId)
        await changeStatus('busy', { clientId, callId })
        console.log('📞 Chamada iniciada:', callId)
        return callId
      } catch (err) {
        console.error('❌ Erro ao iniciar chamada:', err)
        throw err
      }
    },
    [changeStatus, setCurrentCall]
  )

  // 7. Encerrar Chamada
  const endCall = useCallback(async () => {
    try {
      await AgentStatusService.endCall()
      clearCurrentCall()
      await changeStatus('available')
      console.log('📵 Chamada encerrada')
    } catch (err) {
      console.error('❌ Erro ao encerrar chamada:', err)
      throw err
    }
  }, [changeStatus, clearCurrentCall])

  // Mount Effect
  useEffect(() => {
    if (!isAgent) return

    // Refresh status no mount
    refreshStatus()

    // Inicia heartbeat
    startHeartbeat()

    // Cleanup
    return () => {
      stopHeartbeat()
    }
  }, [isAgent]) // Apenas quando isAgent muda

  return {
    status,
    statusLoading,
    error,
    changeStatus,
    startCall,
    endCall,
    refreshStatus
  }
}
```

**Features**:
- **Optimistic Update**: UI atualiza antes da API responder
- **Heartbeat**: Mantém status online a cada 60s
- **Prevenção de Duplicação**: Flags e refs para evitar múltiplos timers
- **Call Management**: Inicia/encerra chamadas

---

## Sistema de Notificação de Leads

### Arquitetura

```
┌───────────────────────────────────────────────────────────┐
│                useLeadNotification Hook                   │
│  • Polling (30s) quando status='available'               │
│  • checkForNewLeads()                                    │
│  • acceptLead() / rejectLead()                           │
└───────────────────────────────────────────────────────────┘
                          ↓
┌───────────────────────────────────────────────────────────┐
│                    MainLayout                             │
│  {pendingLead && <LeadNotificationOverlay />}            │
│  {activeLead && <LeadWidget />}                          │
└───────────────────────────────────────────────────────────┘
```

### Hook: useLeadNotification.js

**Localização**: `src/shared/hooks/useLeadNotification.js`

```javascript
import { useState, useEffect, useCallback, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAgentStatus } from './useAgentStatus'
import ClientsService from '../../domains/clients/clients.service'

export const useLeadNotification = () => {
  const navigate = useNavigate()
  const { status, startCall, endCall } = useAgentStatus()

  // Estado
  const [pendingLead, setPendingLead] = useState(null) // Lead aguardando ação
  const [activeLead, setActiveLead] = useState(null) // Lead em atendimento
  const [knownLeadIds, setKnownLeadIds] = useState(new Set())

  // Refs
  const pollingIntervalRef = useRef(null)

  // 1. Checar novos leads
  const checkForNewLeads = useCallback(async () => {
    // Só busca se estiver disponível
    if (status !== 'available') return

    // Não busca se já tem lead pendente ou ativo
    if (pendingLead || activeLead) return

    try {
      console.log('🔍 Verificando novos leads...')

      const response = await ClientsService.list({
        status: 'lead',
        assigned_to_me: true,
        limit: 10
      })

      const leads = response.clients || response.data || []

      // Filtra apenas leads novos (não conhecidos)
      const newLeads = leads.filter((lead) => !knownLeadIds.has(lead.id))

      if (newLeads.length > 0) {
        console.log('🎉 Novo lead detectado:', newLeads[0])

        // Adiciona à lista de conhecidos
        setKnownLeadIds((prev) => new Set([...prev, newLeads[0].id]))

        // Define como pendente
        setPendingLead(newLeads[0])

        // Toca som de notificação (opcional)
        playNotificationSound()
      }
    } catch (err) {
      console.error('❌ Erro ao verificar leads:', err)
    }
  }, [status, pendingLead, activeLead, knownLeadIds])

  // 2. Iniciar Polling (30s)
  useEffect(() => {
    // Só faz polling se estiver disponível
    if (status !== 'available') {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current)
        pollingIntervalRef.current = null
      }
      return
    }

    console.log('🚀 Iniciando polling de leads (30s intervals)')

    // Primeira verificação após 5s
    const initialTimeout = setTimeout(() => {
      checkForNewLeads()
    }, 5000)

    // Depois a cada 30s
    pollingIntervalRef.current = setInterval(() => {
      checkForNewLeads()
    }, 30000)

    // Cleanup
    return () => {
      clearTimeout(initialTimeout)
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current)
        pollingIntervalRef.current = null
      }
    }
  }, [status, checkForNewLeads])

  // 3. Aceitar Lead
  const acceptLead = useCallback(
    async (lead) => {
      try {
        console.log('✅ Aceitando lead:', lead.id)

        // Chama endpoint de aceitar
        await ClientsService.acceptLead(lead.id)

        // Inicia chamada (muda status para busy)
        await startCall(lead.id)

        // Remove pendente e define como ativo
        setPendingLead(null)
        setActiveLead(lead)

        console.log('🎯 Lead aceito e atendimento iniciado')
      } catch (err) {
        console.error('❌ Erro ao aceitar lead:', err)
      }
    },
    [startCall]
  )

  // 4. Rejeitar Lead
  const rejectLead = useCallback(async (lead, reason = null) => {
    try {
      console.log('❌ Rejeitando lead:', lead.id)

      // Chama endpoint de rejeitar
      await ClientsService.rejectLead(lead.id, reason || 'Agente rejeitou o lead')

      // Remove pendente
      setPendingLead(null)

      console.log('🚫 Lead rejeitado')
    } catch (err) {
      console.error('❌ Erro ao rejeitar lead:', err)
    }
  }, [])

  // 5. Visualizar Detalhes
  const viewLeadDetails = useCallback(
    (lead) => {
      console.log('👁️ Visualizando detalhes do lead:', lead.id)
      navigate(`/clients/${lead.id}`)
      setPendingLead(null)
    },
    [navigate]
  )

  // 6. Encerrar Atendimento
  const endAttendance = useCallback(async () => {
    try {
      console.log('🔚 Encerrando atendimento')

      // Encerra chamada (volta status para available)
      await endCall()

      // Remove lead ativo
      setActiveLead(null)

      console.log('✅ Atendimento encerrado')
    } catch (err) {
      console.error('❌ Erro ao encerrar atendimento:', err)
    }
  }, [endCall])

  // 7. Fechar Widget (sem encerrar atendimento)
  const closeWidget = useCallback(() => {
    console.log('⚠️ Fechando widget (atendimento continua)')
    setActiveLead(null)
  }, [])

  // 8. Play Notification Sound (opcional)
  const playNotificationSound = useCallback(() => {
    try {
      const audio = new Audio('/notification.mp3')
      audio.play()
    } catch (err) {
      console.log('⚠️ Não foi possível tocar som de notificação')
    }
  }, [])

  return {
    pendingLead, // Lead aguardando ação (mostra overlay)
    activeLead, // Lead em atendimento (mostra widget)
    acceptLead, // Aceitar lead
    rejectLead, // Rejeitar lead
    viewLeadDetails, // Ver detalhes completos
    endAttendance, // Encerrar atendimento
    closeWidget // Fechar widget sem encerrar
  }
}
```

### Fluxo Completo

```
1. Agente muda status para 'available'
   ↓
2. useLeadNotification inicia polling (30s)
   ↓
3. Backend distribui lead para agente
   ↓
4. Polling detecta novo lead (checkForNewLeads)
   ↓
5. setPendingLead(lead) → Overlay aparece (💥 BUM!)
   ↓
6. Agente clica "✅ Aceitar"
   ↓
7. acceptLead():
   - ClientsService.acceptLead(id)
   - startCall(id) → Status='busy'
   - setPendingLead(null)
   - setActiveLead(lead)
   ↓
8. Widget aparece com timer
   ↓
9. Agente trabalha (dashboard continua funcional)
   ↓
10. Agente clica "🔚 Encerrar Atendimento"
    ↓
11. endAttendance():
    - endCall() → Status='available'
    - setActiveLead(null)
    ↓
12. Widget desaparece, polling retorna
```

---

## Stores (Zustand)

### agentStatusStore.js

**Localização**: `src/shared/stores/agentStatusStore.js`

```javascript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAgentStatusStore = create(
  persist(
    (set, get) => ({
      // Estado
      status: 'offline', // available | busy | away | offline
      currentCallId: null, // ID da chamada ativa
      lastActivity: null, // Timestamp da última atividade

      // Actions
      setStatus: (status) => {
        set({
          status,
          lastActivity: new Date().toISOString()
        })
        console.log('🔄 Status atualizado no store:', status)
      },

      setCurrentCall: (callId) => {
        set({ currentCallId: callId })
      },

      clearCurrentCall: () => {
        set({ currentCallId: null })
      },

      // Getters
      isOnline: () => {
        const { status } = get()
        return status !== 'offline'
      },

      isAvailable: () => {
        const { status } = get()
        return status === 'available'
      },

      isBusy: () => {
        const { status } = get()
        return status === 'busy'
      }
    }),
    {
      name: 'agent-status-storage', // Nome no localStorage
      partialize: (state) => ({
        // O que persistir
        status: state.status,
        currentCallId: state.currentCallId,
        lastActivity: state.lastActivity
      })
    }
  )
)
```

---

### authStore.js

**Localização**: `src/shared/stores/authStore.js`

```javascript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      setAuth: (user, token) => {
        set({ user, token, isAuthenticated: true })
      },

      clearAuth: () => {
        set({ user: null, token: null, isAuthenticated: false })
      },

      updateUser: (userData) => {
        set((state) => ({
          user: { ...state.user, ...userData }
        }))
      }
    }),
    {
      name: 'auth-storage'
    }
  )
)
```

---

### companyStore.js

**Localização**: `src/shared/stores/companyStore.js`

```javascript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCompanyStore = create(
  persist(
    (set) => ({
      currentCompany: null,
      companies: [],

      setCurrentCompany: (company) => {
        set({ currentCompany: company })
      },

      setCompanies: (companies) => {
        set({ companies })
      }
    }),
    {
      name: 'company-storage'
    }
  )
)
```

---

## Services

### http.service.js

**Localização**: `src/shared/services/http.service.js`

```javascript
import axios from 'axios'
import { useAuthStore } from '../stores/authStore'
import { useCompanyStore } from '../stores/companyStore'

// Cria instância do Axios
const httpService = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request Interceptor - Adiciona token e company
httpService.interceptors.request.use(
  (config) => {
    // Token de autenticação
    const token = useAuthStore.getState().token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // Company ID (multi-tenant)
    const companyId = useCompanyStore.getState().currentCompany?.id
    if (companyId) {
      config.headers['X-Company-ID'] = companyId
    }

    console.log('🌐 Request:', config.method.toUpperCase(), config.url)
    return config
  },
  (error) => {
    console.error('❌ Request Error:', error)
    return Promise.reject(error)
  }
)

// Response Interceptor - Trata erros 401/403
httpService.interceptors.response.use(
  (response) => {
    console.log('✅ Response:', response.status, response.config.url)
    return response
  },
  (error) => {
    console.error(
      '❌ Response Error:',
      error.response?.status,
      error.config?.url
    )

    // 401 Unauthorized - Token expirado
    if (error.response?.status === 401) {
      useAuthStore.getState().clearAuth()
      window.location.href = '/login'
    }

    // 403 Forbidden - Sem permissão
    if (error.response?.status === 403) {
      console.error('🚫 Acesso negado')
    }

    return Promise.reject(error)
  }
)

export default httpService
```

---

## Roteamento

**Localização**: `src/routes/index.jsx` (presumido)

```javascript
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from '../shared/components/Layout/MainLayout'
import AuthGuard from '../shared/guards/AuthGuard'

// Pages
import Login from '../domains/auth/Login.page'
import Dashboard from '../domains/dashboard/Dashboard.page'
import Clients from '../domains/clients/Clients.page'
import Agents from '../domains/agents/Agents.page'
import Teams from '../domains/teams/Teams.page'
import Managers from '../domains/managers/Managers.page'
import Financial from '../domains/financial/Financial.page'
import Company from '../domains/system/Company.page'
import NotFound from '../domains/public/NotFound.page'

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route element={<AuthGuard />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/agents" element={<Agents />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/managers" element={<Managers />} />
            <Route path="/financial" element={<Financial />} />
            <Route path="/company" element={<Company />} />
          </Route>
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
```

---

## Fluxos Principais

### 1. Fluxo de Login

```
Login.page.jsx
   ↓ (submit)
AuthService.login(email, password, companyId)
   ↓
POST /auth/login
   ↓
Backend valida e retorna { user, token }
   ↓
authStore.setAuth(user, token)
   ↓
localStorage.setItem('auth-storage', ...)
   ↓
Navigate to /dashboard
   ↓
AuthGuard verifica isAuthenticated
   ↓
MainLayout renderiza
   ↓
useAgentStatus executa:
   - refreshStatus()
   - startHeartbeat()
   ↓
useLeadNotification inicia polling (se status='available')
```

### 2. Fluxo de Atendimento de Lead

```
1. Agente online (status='available')
   ↓
2. Backend distribui lead
   ↓
3. Polling detecta (30s)
   ↓
4. Overlay aparece (💥 BUM!)
   ↓
5. Agente aceita → acceptLead()
   ↓
6. Status='busy' + Widget aparece
   ↓
7. Agente trabalha
   ↓
8. Agente encerra → endAttendance()
   ↓
9. Status='available' + Widget desaparece
   ↓
10. Volta ao início
```

### 3. Fluxo de Mudança de Status

```
DynamicSidebar → Clique em botão 🟢
   ↓
changeStatus('available')
   ↓
setStatusGlobal('available') → Zustand (optimistic)
   ↓
UI atualiza IMEDIATAMENTE
   ↓
AgentStatusService.setStatus('available')
   ↓
POST /agents/status
   ↓
Backend atualiza Redis
   ↓
Response 200 OK
   ↓
(Se erro: rollback para 'offline')
```

---

## Configuração e Execução

### Instalação

```bash
cd sistema-cap-dashboard
npm install
```

### Variáveis de Ambiente

Crie `.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

### Desenvolvimento

```bash
npm run dev
```

Abre em `http://localhost:5173`

### Build

```bash
npm run build
```

Gera arquivos em `dist/`

### Preview

```bash
npm run preview
```

---

## Dependências Principais

```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^7.1.4",
    "zustand": "^5.0.3",
    "axios": "^1.7.9",
    "tailwindcss": "^4.1.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "vite": "^6.0.11",
    "eslint": "^9.18.0"
  }
}
```

---

## Troubleshooting

### Erro: "Milhares de requisições por segundo"

**Causa**: Múltiplos timers de heartbeat/polling

**Solução**:
- Verificar `isHeartbeatRunningRef` em useAgentStatus
- Verificar `sessionStorage` flag para refreshStatus
- Verificar cleanup de intervals

### Erro: Status não atualiza na UI

**Causa**: Estado local em vez de global

**Solução**:
- Usar `useAgentStatusStore` (Zustand)
- Verificar que todos os componentes leem do mesmo store

### Erro: Overlay não aparece

**Causa**: `pendingLead` não está sendo setado

**Solução**:
- Verificar polling está ativo (status='available')
- Verificar `MainLayout` tem conditional render
- Verificar endpoint `/clients?assigned_to_me=true`

---

## Arquivos de Configuração

### vite.config.js

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
})
```

### tailwind.config.js (presumido)

```javascript
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {}
  },
  plugins: []
}
```

### .env.example

```env
VITE_API_URL=http://localhost:3000/api
```

---

## 🗺️ MAPA COMPLETO DE ROTAS DO SISTEMA

**Baseado em: `backend/src/Config/menu.js`**

### 📊 **Dashboard**
- `/dashboard` - Dashboard principal

### 🏢 **Operações**
- `/operations/teams` - Gestão de Times
- `/operations/managers` - Gestão de Gerentes
- `/operations/agents` - Gestão de Agentes

### 👥 **Clientes**
- `/clients/all` - Todos os Clientes
- `/clients/leads` - Leads
- `/clients/prospects` - Prospects
- `/clients/active` - Clientes Ativos
- `/clients/at-risk` - Clientes em Risco
- `/clients/discarded` - Clientes Descartados
- `/clients/routing` - Direcionamento de Clientes
- `/clients/:id` - Detalhes do Cliente

### 🎯 **Funil de Captação**
- `/funnel/board` - Quadro Kanban
- `/funnel/pipeline` - Pipeline de Vendas
- `/funnel/journey` - Jornada do Cliente

### 💬 **Interações**
- `/interactions/all` - Todas Interações
- `/interactions/schedule` - Agenda
- `/interactions/tasks` - Minhas Tarefas
- `/interactions/followup` - Follow-ups

### 📄 **Propostas**
- `/proposals/all` - Todas Propostas
- `/proposals/draft` - Rascunhos
- `/proposals/sent` - Propostas Enviadas
- `/proposals/accepted` - Propostas Aceitas
- `/proposals/new` - Nova Proposta

### 📝 **Contratos**
- `/contracts/active` - Contratos Ativos
- `/contracts/pending` - Contratos Pendentes
- `/contracts/expiring` - Contratos a Vencer
- `/contracts/renewal` - Renovações

### 💰 **Financeiro**
- `/financial/overview` - Visão Geral
- `/financial/transactions` - Transações
- `/financial/invoices` - Faturas
- `/financial/receivables` - A Receber
- `/financial/overdue` - Faturas Vencidas
- `/financial/reports` - Relatórios Financeiros

### ❤️ **Retenção**
- `/retention/dashboard` - Dashboard de Retenção
- `/retention/at-risk` - Clientes em Risco
- `/retention/churn` - Análise de Churn
- `/retention/winback` - Estratégias de Reconquista
- `/retention/nps` - Net Promoter Score

### 📊 **Análises (Analytics)**
- `/analytics/overview` - Visão Geral
- `/analytics/performance` - Performance
- `/analytics/conversion` - Análise de Conversão
- `/analytics/metrics` - Métricas

### ⚙️ **Configurações**
- `/settings/brands` - Marcas
- `/settings/platforms` - Plataformas
- `/settings/acquisition` - Configurações de Captação
- `/settings/whitelist` - Whitelist de IPs
- `/settings/integrations` - Integrações

### 🖥️ **Sistema**
- `/system/company` - Configurações da Empresa
- `/system/users` - Gestão de Usuários
- `/system/roles` - Perfis e Permissões
- `/system/support` - Suporte
- `/system/history` - Histórico de Atividades
- `/system/logs` - Logs do Sistema

### 🔐 **Autenticação**
- `/login` - Login
- `/forgot-password` - Recuperar Senha
- `/logout` - Logout

### 🌐 **Público**
- `/` - Landing Page
- `/public/landing` - Landing Page Alternativa
- `/public/first-access` - Primeiro Acesso

---

## 📋 **Status de Implementação das Rotas**

| Módulo | Status | Observações |
|--------|--------|-------------|
| Dashboard | ✅ Implementado | Dashboard.page.jsx |
| Operações | ✅ Implementado | Teams, Managers, Agents |
| Clientes | ✅ Implementado | Todas rotas + detalhes |
| Funil | ⚠️ Parcial | Criado domínio `/funnels` (diferente do menu) |
| Interações | ⏳ Pendente | - |
| Propostas | ⏳ Pendente | - |
| Contratos | ⏳ Pendente | - |
| Financeiro | ✅ Implementado | Financial.page.jsx |
| Retenção | ⏳ Pendente | - |
| Analytics | ⏳ Pendente | - |
| Configurações | ⏳ Pendente | - |
| Sistema | ✅ Implementado | Company.page.jsx |
| Autenticação | ✅ Implementado | Login, ForgotPassword |
| Público | ✅ Implementado | Landing, FirstAccess |

**Legenda:**
- ✅ Implementado: Rota e página criadas
- ⚠️ Parcial: Funcionalidade existe mas rota diferente
- ⏳ Pendente: Ainda não implementado

---

## Próximos Passos (Futuro)

1. **WebSocket** para notificações instantâneas
2. **VoIP Integration** para chamadas reais
3. **Manager Dashboard** para monitorar agentes
4. **Analytics** com gráficos de conversão
5. **Mobile App** com React Native
6. **E2E Tests** com Cypress

---

## ⚠️ REGRAS OBRIGATÓRIAS DE DESENVOLVIMENTO

### 🎨 **1. Novas Páginas SEMPRE com Theme**
- **TODA nova página DEVE utilizar o sistema de temas (light/dark)**
- Importar e usar `themeStore` em componentes novos
- Aplicar classes responsivas ao tema do Tailwind
- **NUNCA criar páginas sem suporte a tema**

### 🔔 **2. NUNCA usar window.alert()**
- **PROIBIDO o uso de `window.alert()`, `window.confirm()` ou `window.prompt()`**
- **SEMPRE usar o sistema de notificações do projeto:**
  - `useToast()` hook para notificações toast
  - `ToastContainer` para gerenciar notificações
  - `ConfirmDialog` para confirmações
- Exemplo correto:
```javascript
import { useToast } from '../shared/hooks/useToast'

const { showToast } = useToast()
showToast('Operação concluída!', 'success')
```

### 🚫 **3. NUNCA Modificar Código Pronto**
- **JAMAIS alterar código que já está funcionando sem motivo explícito**
- Antes de modificar, entender completamente o funcionamento atual
- Se precisar adicionar funcionalidade, ESTENDER e não REESCREVER
- Respeitar a arquitetura e padrões existentes
- Em caso de dúvida, criar novo componente em vez de modificar existente

### 🌐 **4. SEMPRE Usar Services com Config da API**
- **TODA comunicação com backend DEVE usar services**
- Services ficam em `domains/{domain}/services/` ou `shared/services/`
- **SEMPRE usar `httpService` (Axios configurado)** para requisições HTTP
- Configuração da API está em `src/config/api.config.js`
- Exemplo correto:
```javascript
import httpService from '../../shared/services/http.service'

const MyService = {
  getData: async () => {
    const response = await httpService.get('/my-endpoint')
    return response.data
  }
}
```

### 📡 **5. NUNCA Usar Fetch/Axios Direto nos Domínios**
- **PROIBIDO usar `fetch()` ou instanciar novo `axios` diretamente**
- **PROIBIDO fazer requisições HTTP em componentes**
- **CADA domínio TEM seu próprio service** (`{domain}.service.js`)
- Services encapsulam toda lógica de comunicação com backend
- Componentes APENAS chamam métodos dos services
- Exemplo INCORRETO:
```javascript
// ❌ NUNCA FAZER ISSO
const response = await fetch('http://api.com/endpoint')
const data = await axios.get('http://api.com/endpoint')
```
- Exemplo CORRETO:
```javascript
// ✅ SEMPRE FAZER ASSIM
import ClientsService from './clients.service'
const data = await ClientsService.list()
```

### 📋 **Resumo das Regras**
1. ✅ Novas páginas com theme system
2. ❌ Nunca `window.alert()` → Usar `useToast()`
3. ❌ Nunca mexer em código pronto sem necessidade
4. ✅ Sempre usar services com `httpService`
5. ❌ Nunca `fetch()`/`axios` direto → Sempre usar services do domínio

**ESTAS REGRAS SÃO OBRIGATÓRIAS E DEVEM SER SEGUIDAS EM TODO O DESENVOLVIMENTO**

---

**FIM DA DOCUMENTAÇÃO COMPLETA DO FRONTEND CAP SYSTEM**

**Documentado para continuação em novas sessões Claude Agent.**
