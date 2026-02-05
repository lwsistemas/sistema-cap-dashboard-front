import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './shared/components/Layout/MainLayout'
import DashboardPage from './domains/dashboard/Dashboard.page'
import TeamsPage from './domains/teams/Teams.page'
import ManagersPage from './domains/managers/Managers.page'
import AgentsPage from './domains/agents/Agents.page'
import FinancialPage from './domains/financial/Financial.page'
import ClientsPage from './domains/clients/Clients.page'
import ClientDetailPage from './domains/clients/ClientDetail.page'
import FunnelPipelinePage from './domains/funnel/FunnelPipeline.page'
import FunnelBoardPage from './domains/funnel/FunnelBoard.page'
import FunnelJourneyPage from './domains/funnel/FunnelJourney.page'
import InteractionAllPage from './domains/interaction/InteractionAll.page'
import InteractionDetailPage from './domains/interaction/InteractionDetail.page'
import InteractionSchedulePage from './domains/interaction/InteractionSchedule.page'
import InteractionTasksPage from './domains/interaction/InteractionTasks.page'
import InteractionFollowupPage from './domains/interaction/InteractionFollowup.page'
import ProposalAllPage from './domains/proposal/ProposalAll.page'
import ProposalDraftPage from './domains/proposal/ProposalDraft.page'
import ProposalSentPage from './domains/proposal/ProposalSent.page'
import ProposalAcceptedPage from './domains/proposal/ProposalAccepted.page'
import ProposalNewPage from './domains/proposal/ProposalNew.page'
import ProposalDetailPage from './domains/proposal/ProposalDetail.page'
import LoginPage from './domains/auth/Login.page'
import ForgotPasswordPage from './domains/auth/ForgotPassword.page'
import LandingPage from './domains/public/Landing.page'
import FirstAccessPage from './domains/public/FirstAccess.page'
import CompanyPage from './domains/system/Company.page'
import NotFoundPage from './domains/public/NotFound.page'
import { useAuthStore } from './shared/stores/authStore'
import CompanyProvider from './shared/components/CompanyProvider'
import ErrorBoundary from './shared/components/ErrorBoundary'

function App() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const logout = useAuthStore((state) => state.logout)

  return (
    <ErrorBoundary>
      <CompanyProvider>
        <BrowserRouter>
      <Routes>
        {/* Rota principal - Landing page */}
        <Route path="/" element={<LandingPage />} />

        {/* Rotas públicas */}
        <Route path="/public/landing" element={<LandingPage />} />
        <Route path="/public/first-access" element={<FirstAccessPage />} />

        {/* Rotas de autenticação */}
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <LoginPage />
            )
          }
        />
        <Route
          path="/forgot-password"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <ForgotPasswordPage />
            )
          }
        />

        {/* Rotas protegidas */}
        <Route
          element={
            isAuthenticated ? (
              <MainLayout />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        >
          <Route path="/dashboard" element={<DashboardPage />} />

          {/* Operations */}
          <Route path="/operations/teams" element={<TeamsPage />} />
          <Route path="/operations/managers" element={<ManagersPage />} />
          <Route path="/operations/agents" element={<AgentsPage />} />

          {/* Clients */}
          <Route path="/clients/all" element={<ClientsPage />} />
          <Route path="/clients/leads" element={<ClientsPage />} />
          <Route path="/clients/prospects" element={<ClientsPage />} />
          <Route path="/clients/active" element={<ClientsPage />} />
          <Route path="/clients/at-risk" element={<ClientsPage />} />
          <Route path="/clients/discarded" element={<ClientsPage />} />
          <Route path="/clients/routing" element={<ClientsPage />} />
          <Route path="/clients/:id" element={<ClientDetailPage />} />

          {/* Funnel de Captação */}
          <Route path="/funnel/board" element={<FunnelBoardPage />} />
          <Route path="/funnel/pipeline" element={<FunnelPipelinePage />} />
          <Route path="/funnel/journey" element={<FunnelJourneyPage />} />

          {/* Interactions */}
          <Route path="/interactions/all" element={<InteractionAllPage />} />
          <Route path="/interactions/detail" element={<InteractionDetailPage />} />
          <Route path="/interactions/schedule" element={<InteractionSchedulePage />} />
          <Route path="/interactions/tasks" element={<InteractionTasksPage />} />
          <Route path="/interactions/followup" element={<InteractionFollowupPage />} />

          {/* Proposals */}
          <Route path="/proposals/all" element={<ProposalAllPage />} />
          <Route path="/proposals/draft" element={<ProposalDraftPage />} />
          <Route path="/proposals/sent" element={<ProposalSentPage />} />
          <Route path="/proposals/accepted" element={<ProposalAcceptedPage />} />
          <Route path="/proposals/new" element={<ProposalNewPage />} />
          <Route path="/proposals/detail" element={<ProposalDetailPage />} />

          {/* Financial */}
          <Route path="/financial/overview" element={<FinancialPage />} />
          <Route path="/financial/transactions" element={<FinancialPage />} />
          <Route path="/financial/invoices" element={<FinancialPage />} />
          <Route path="/financial/receivables" element={<FinancialPage />} />
          <Route path="/financial/overdue" element={<FinancialPage />} />
          <Route path="/financial/reports" element={<FinancialPage />} />
          <Route
            path="/support"
            element={
              <div className="p-8">
                <h1 className="text-3xl font-bold mb-8 text-gray-800">Suporte</h1>
                <p className="text-gray-600">Página em construção...</p>
              </div>
            }
          />
          <Route
            path="/brands"
            element={
              <div className="p-8">
                <h1 className="text-3xl font-bold mb-8 text-gray-800">Marcas</h1>
                <p className="text-gray-600">Página em construção...</p>
              </div>
            }
          />
          <Route
            path="/platforms"
            element={
              <div className="p-8">
                <h1 className="text-3xl font-bold mb-8 text-gray-800">Plataformas</h1>
                <p className="text-gray-600">Página em construção...</p>
              </div>
            }
          />
          <Route
            path="/captures"
            element={
              <div className="p-8">
                <h1 className="text-3xl font-bold mb-8 text-gray-800">Captações</h1>
                <p className="text-gray-600">Página em construção...</p>
              </div>
            }
          />
          <Route
            path="/whitelist"
            element={
              <div className="p-8">
                <h1 className="text-3xl font-bold mb-8 text-gray-800">Whitelist</h1>
                <p className="text-gray-600">Página em construção...</p>
              </div>
            }
          />
          <Route
            path="/history"
            element={
              <div className="p-8">
                <h1 className="text-3xl font-bold mb-8 text-gray-800">Histórico</h1>
                <p className="text-gray-600">Página em construção...</p>
              </div>
            }
          />

          {/* System */}
          <Route path="/system/company" element={<CompanyPage />} />

          <Route
            path="/logout"
            element={<LogoutHandler onLogout={logout} />}
          />
        </Route>

        {/* 404 - Catch all */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </BrowserRouter>
    </CompanyProvider>
    </ErrorBoundary>
  )
}

// Componente helper para logout
function LogoutHandler({ onLogout }) {
  onLogout()
  return <Navigate to="/login" replace />
}

export default App
