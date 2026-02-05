import { useState, useEffect } from 'react'
import { useThemeStore } from '../../stores/themeStore'
import { useNavigate } from 'react-router-dom'

/**
 * Widget flutuante que fica aberto durante o atendimento
 * Mostra cronômetro e dados do lead
 */
const LeadWidget = ({ lead, onClose, onStartCall, onEndCall }) => {
  const theme = useThemeStore((state) => state.theme)
  const navigate = useNavigate()

  const [elapsedTime, setElapsedTime] = useState(0)
  const [isMinimized, setIsMinimized] = useState(false)
  const [position, setPosition] = useState({ x: window.innerWidth - 420, y: 100 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })

  // Cronômetro
  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedTime((prev) => prev + 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  // Formatar tempo (HH:MM:SS)
  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  // Drag handlers
  const handleMouseDown = (e) => {
    if (e.target.closest('.no-drag')) return
    setIsDragging(true)
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    })
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    setPosition({
      x: e.clientX - dragOffset.x,
      y: e.clientY - dragOffset.y
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging, dragOffset])

  const handleViewDetails = () => {
    navigate(`/clients/all?clientId=${lead.id}`)
  }

  if (isMinimized) {
    return (
      <div
        className={`fixed z-[9998] transition-all cursor-move ${
          theme === 'dark' ? 'bg-slate-900 border-slate-700' : 'bg-white border-gray-200'
        } border-2 rounded-full shadow-2xl`}
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center gap-3 p-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className={`text-sm font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {formatTime(elapsedTime)}
            </span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setIsMinimized(false)
            }}
            className="no-drag w-6 h-6 rounded-full bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center text-xs font-bold transition-all"
          >
            ↑
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`fixed z-[9998] transition-all cursor-move ${
        theme === 'dark'
          ? 'bg-slate-900 border-slate-700'
          : 'bg-white border-gray-200'
      } border-2 rounded-2xl shadow-2xl`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: '380px'
      }}
      onMouseDown={handleMouseDown}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className={`text-sm font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Em Atendimento
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation()
              setIsMinimized(true)
            }}
            className="no-drag w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center text-sm transition-all"
          >
            −
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onClose()
            }}
            className="no-drag w-8 h-8 rounded-lg bg-red-500 hover:bg-red-600 text-white flex items-center justify-center text-sm transition-all"
          >
            ×
          </button>
        </div>
      </div>

      {/* Timer */}
      <div className={`p-4 text-center ${theme === 'dark' ? 'bg-slate-800/50' : 'bg-gray-50'}`}>
        <p className={`text-xs font-medium mb-1 ${theme === 'dark' ? 'text-slate-500' : 'text-gray-500'}`}>
          Tempo de Atendimento
        </p>
        <p className="text-4xl font-black bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
          {formatTime(elapsedTime)}
        </p>
      </div>

      {/* Lead Info */}
      <div className="p-4 space-y-3">
        <div>
          <p className={`text-xs font-bold uppercase mb-1 ${theme === 'dark' ? 'text-slate-500' : 'text-gray-500'}`}>
            Cliente
          </p>
          <p className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {lead.full_name || lead.company_name}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className={`text-xs font-bold uppercase mb-1 ${theme === 'dark' ? 'text-slate-500' : 'text-gray-500'}`}>
              Telefone
            </p>
            <p className={`text-sm font-medium ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
              {lead.phone || lead.mobile || 'N/A'}
            </p>
          </div>

          <div>
            <p className={`text-xs font-bold uppercase mb-1 ${theme === 'dark' ? 'text-slate-500' : 'text-gray-500'}`}>
              Status
            </p>
            <span className="inline-flex px-2 py-1 rounded-md text-xs font-bold bg-green-500/20 text-green-400">
              {lead.status}
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="p-4 border-t border-slate-700 space-y-2">
        <button
          onClick={(e) => {
            e.stopPropagation()
            handleViewDetails()
          }}
          className="no-drag w-full py-3 rounded-xl font-bold text-sm bg-blue-500 hover:bg-blue-600 text-white transition-all"
        >
          👁️ Ver Detalhes Completos
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onStartCall()
            }}
            className="no-drag py-2 rounded-lg font-bold text-xs bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/50 transition-all"
          >
            📞 Ligar
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              onEndCall()
            }}
            className="no-drag py-2 rounded-lg font-bold text-xs bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/50 transition-all"
          >
            📴 Encerrar
          </button>
        </div>
      </div>
    </div>
  )
}

export default LeadWidget
