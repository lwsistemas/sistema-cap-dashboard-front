import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../shared/stores/authStore'
import { useThemeStore } from '../../shared/stores/themeStore'
import { useCompanyStore } from '../../shared/stores/companyStore'

const NotFoundPage = () => {
  const navigate = useNavigate()
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const theme = useThemeStore((state) => state.theme)
  const getCompanyName = useCompanyStore((state) => state.getCompanyName)

  const handleGoBack = () => {
    if (isAuthenticated) {
      navigate('/dashboard')
    } else {
      navigate('/')
    }
  }

  return (
    <div className={`min-h-screen flex items-center justify-center ${
      theme === 'dark' ? 'bg-slate-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'
    }`}>
      <div className="text-center px-6">
        {/* 404 Number */}
        <div className="relative mb-8">
          <h1 className={`text-[200px] font-black leading-none ${
            theme === 'dark' ? 'text-slate-800' : 'text-gray-200'
          }`}>
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl animate-bounce">🔍</div>
          </div>
        </div>

        {/* Message */}
        <h2 className={`text-4xl font-black mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          Página Não Encontrada
        </h2>
        <p className={`text-xl mb-8 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
          A página que você procura não existe ou foi movida.
        </p>

        {/* Illustration */}
        <div className="mb-12">
          <div className="inline-block relative">
            <div className={`w-64 h-64 rounded-full ${
              theme === 'dark'
                ? 'bg-gradient-to-br from-slate-800 to-slate-700'
                : 'bg-gradient-to-br from-blue-100 to-purple-100'
            } flex items-center justify-center`}>
              <div className="text-8xl">🚀</div>
            </div>
            {/* Floating elements */}
            <div className="absolute top-0 right-0 text-4xl animate-pulse">⭐</div>
            <div className="absolute bottom-0 left-0 text-3xl animate-ping" style={{ animationDuration: '2s' }}>💫</div>
            <div className="absolute top-1/2 -left-8 text-2xl animate-bounce" style={{ animationDelay: '0.5s' }}>✨</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleGoBack}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-black text-lg rounded-2xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
          >
            {isAuthenticated ? '🏠 Voltar ao Dashboard' : '🏠 Ir para Home'}
          </button>

          <button
            onClick={() => navigate(-1)}
            className={`px-8 py-4 font-bold text-lg rounded-2xl transition-all duration-300 hover:scale-105 ${
              theme === 'dark'
                ? 'bg-slate-800 text-white hover:bg-slate-700'
                : 'bg-white text-gray-900 hover:bg-gray-50 border-2 border-gray-200'
            }`}
          >
            ← Voltar
          </button>
        </div>

        {/* Footer */}
        <p className={`mt-12 text-sm ${theme === 'dark' ? 'text-slate-500' : 'text-gray-500'}`}>
          {getCompanyName()} • 2026
        </p>
      </div>
    </div>
  )
}

export default NotFoundPage
