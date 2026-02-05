import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { useThemeStore } from '../../stores/themeStore'

/**
* Overlay que aparece quando um novo lead chega
* Efeito de "BUM!" com animação explosiva
*/

const LeadNotificationOverlay = ({ lead, onAccept, onReject, onViewDetails }) => {
  const theme = useThemeStore((state) => state.theme)
  const navigate = useNavigate()
  const [isVisible, setIsVisible] = useState(false)
  const [isClosing, setIsClosing] = useState(false)

  useEffect(() => {
    // Animação de entrada
    setTimeout(() => setIsVisible(true), 10)
  }, [])

  const handleAccept = async () => {
    console.log('🟢 Overlay: Botão aceitar clicado')
    setIsClosing(true)
    setTimeout(async () => {
      try {
        console.log('🟡 Overlay: Chamando onAccept...')
        const leadId = await onAccept(lead)
        console.log('🟢 Overlay: onAccept retornou leadId:', leadId)
        // Navegar para a página de detalhes do cliente
        console.log('🎯 Navegando para /clients/' + leadId)
        navigate(`/clients/${leadId}`)
      } catch (error) {
        console.error('❌ Overlay: Erro ao aceitar lead:', error)
      }
    }, 300)
  }

  const handleReject = () => {
    setIsClosing(true)
    setTimeout(() => {
      onReject(lead)
    }, 300)
  }

  const handleViewDetails = () => {
    setIsClosing(true)
    setTimeout(() => {
      onViewDetails(lead)
    }, 300)
  }

  return createPortal(
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center p-4 transition-all duration-300 ${
        isVisible && !isClosing ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.8)' }}
    >
      {/* BUM Effect */}
      <div
        className={`absolute inset-0 transition-all duration-500 ${
          isVisible && !isClosing ? 'scale-100 opacity-0' : 'scale-0 opacity-100'
        }`}
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.5) 0%, rgba(147, 51, 234, 0.3) 50%, transparent 70%)',
        }}
      ></div>

      {/* Card do Lead */}
      <div
        className={`relative max-w-2xl w-full transition-all duration-500 ${
          isVisible && !isClosing
            ? 'scale-100 rotate-0 opacity-100'
            : 'scale-50 rotate-12 opacity-0'
        }`}
      >
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-50 animate-pulse"></div>

        {/* Card content */}
        <div
          className={`relative rounded-3xl p-8 shadow-2xl border-2 ${
            theme === 'dark'
              ? 'bg-slate-900 border-purple-500'
              : 'bg-white border-purple-400'
          }`}
        >
          {/* Header explosivo */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 mb-4 animate-bounce">
              <span className="text-5xl">💥</span>
            </div>
            <h1 className="text-4xl font-black bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-2">
              NOVO LEAD!
            </h1>
            <p className={`text-lg font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
              Um novo cliente está aguardando atendimento
            </p>
          </div>

          {/* Dados do Lead */}
          <div
            className={`rounded-2xl p-6 mb-6 ${
              theme === 'dark' ? 'bg-slate-800/50' : 'bg-gray-50'
            }`}
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className={`text-xs font-bold uppercase mb-1 ${theme === 'dark' ? 'text-slate-500' : 'text-gray-500'}`}>
                  Nome
                </p>
                <p className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {lead.full_name || lead.company_name || 'Sem nome'}
                </p>
              </div>

              <div>
                <p className={`text-xs font-bold uppercase mb-1 ${theme === 'dark' ? 'text-slate-500' : 'text-gray-500'}`}>
                  Telefone
                </p>
                <p className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {lead.phone || lead.mobile || lead.whatsapp || 'Não informado'}
                </p>
              </div>

              <div>
                <p className={`text-xs font-bold uppercase mb-1 ${theme === 'dark' ? 'text-slate-500' : 'text-gray-500'}`}>
                  Email
                </p>
                <p className={`text-sm font-medium ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                  {lead.email || 'Não informado'}
                </p>
              </div>

              <div>
                <p className={`text-xs font-bold uppercase mb-1 ${theme === 'dark' ? 'text-slate-500' : 'text-gray-500'}`}>
                  Origem
                </p>
                <p className={`text-sm font-medium ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                  {lead.source || 'Não informado'}
                </p>
              </div>
            </div>

            {lead.campaign && (
              <div className="mt-4 pt-4 border-t border-slate-700">
                <p className={`text-xs font-bold uppercase mb-1 ${theme === 'dark' ? 'text-slate-500' : 'text-gray-500'}`}>
                  Campanha
                </p>
                <p className={`text-sm font-medium ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                  {lead.campaign}
                </p>
              </div>
            )}
          </div>

          {/* Ações */}
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={handleReject}
              className={`py-4 px-6 rounded-xl font-bold text-sm transition-all hover:scale-105 ${
                theme === 'dark'
                  ? 'bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/50'
                  : 'bg-red-50 hover:bg-red-100 text-red-600 border border-red-200'
              }`}
            >
              ❌ Recusar
            </button>

            <button
              onClick={handleViewDetails}
              className={`py-4 px-6 rounded-xl font-bold text-sm transition-all hover:scale-105 ${
                theme === 'dark'
                  ? 'bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 border border-blue-500/50'
                  : 'bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200'
              }`}
            >
              👁️ Detalhes
            </button>

            <button
              onClick={handleAccept}
              className="py-4 px-6 rounded-xl font-bold text-sm transition-all hover:scale-105 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg shadow-green-500/50"
            >
              ✅ Aceitar
            </button>
          </div>

          {/* Timer warning */}
          <div className="mt-4 text-center">
            <p className={`text-xs font-medium ${theme === 'dark' ? 'text-slate-500' : 'text-gray-500'}`}>
              ⏰ Responda rapidamente para não perder o lead
            </p>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}

export default LeadNotificationOverlay
