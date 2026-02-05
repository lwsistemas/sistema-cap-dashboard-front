import { Component } from 'react'
import { useNavigate } from 'react-router-dom'

/**
 * Error Boundary - Captura erros não tratados e redireciona para landing page
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('🚨 Error Boundary capturou erro:', error, errorInfo)

    // Limpar autenticação
    try {
      localStorage.removeItem('auth-storage')
      localStorage.removeItem('agent-status-storage')
      localStorage.removeItem('company-storage')
      sessionStorage.clear()
      console.log('🔓 Storage limpo após erro crítico')
    } catch (e) {
      console.error('Erro ao limpar storage:', e)
    }

    // Redirecionar após 2 segundos
    setTimeout(() => {
      window.location.href = '/'
    }, 2000)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-50">
          <div className="text-center max-w-md p-8">
            <div className="mb-6">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-red-100 mb-4">
                <span className="text-5xl">⚠️</span>
              </div>
              <h1 className="text-3xl font-black text-gray-900 mb-2">
                Ops! Algo deu errado
              </h1>
              <p className="text-gray-600 mb-4">
                O sistema encontrou um erro inesperado.
              </p>
              <div className="bg-white rounded-lg p-4 border border-red-200 mb-4">
                <p className="text-sm text-red-600 font-mono">
                  {this.state.error?.message || 'Erro desconhecido'}
                </p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2 text-blue-600">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
                <span className="text-sm font-semibold">
                  Redirecionando para página inicial...
                </span>
              </div>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

// HOC para usar com hooks
export function withErrorBoundary(Component) {
  return function WrappedComponent(props) {
    return (
      <ErrorBoundary>
        <Component {...props} />
      </ErrorBoundary>
    )
  }
}

export default ErrorBoundary
