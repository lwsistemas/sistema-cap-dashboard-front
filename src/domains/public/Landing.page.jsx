import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useCompanyStore } from '../../shared/stores/companyStore'

const LandingPage = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const company = useCompanyStore((state) => state.company)
  const getCompanyName = useCompanyStore((state) => state.getCompanyName)
  const getLogoSmall = useCompanyStore((state) => state.getLogoSmall)

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const companyName = getCompanyName()
  const logoSmall = getLogoSmall()

  return (
    <div className="min-h-screen bg-black overflow-hidden relative">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-purple-950 to-black opacity-80"></div>

      {/* Moving gradient orbs */}
      <div
        className="absolute w-96 h-96 bg-gradient-to-r from-blue-600/30 to-purple-600/30 rounded-full blur-3xl transition-all duration-1000"
        style={{
          left: `${mousePosition.x * 0.02}px`,
          top: `${mousePosition.y * 0.02}px`
        }}
      ></div>
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-gradient-to-r from-pink-600/30 to-orange-600/30 rounded-full blur-3xl animate-pulse"></div>

      {/* Header */}
      <header className="relative bg-black/30 backdrop-blur-xl border-b border-white/10">
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            {logoSmall ? (
              <img
                src={logoSmall}
                alt={companyName}
                className="w-12 h-12 rounded-2xl shadow-2xl shadow-purple-500/50 transform group-hover:rotate-180 transition-transform duration-500 object-contain"
              />
            ) : (
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-2xl shadow-purple-500/50 transform group-hover:rotate-180 transition-transform duration-500">
                {companyName.charAt(0)}
              </div>
            )}
            <h1 className="text-3xl font-black text-white">
              {companyName.split(' ')[0]}<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-pulse">{companyName.split(' ').slice(1).join(' ')}</span>
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/public/first-access"
              className="px-6 py-3 bg-white/5 backdrop-blur-sm text-white font-bold rounded-xl hover:bg-white/10 transition-all duration-300 border border-white/20 hover:border-white/40 hover:scale-105"
            >
              🚀 Primeiro Acesso
            </Link>
            <Link
              to="/login"
              className="px-6 py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
            >
              ✨ Entrar
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="relative container mx-auto px-6 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Main Hero */}
          <div className="text-center mb-32">
            <div className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-full border border-purple-500/30">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 font-bold">
                ⚡ Sistema de Gestão Revolucionário
              </span>
            </div>

            <h2 className="text-7xl md:text-8xl font-black text-white mb-8 leading-tight">
              Domine o Jogo.
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
                Seja o Melhor.
              </span>
            </h2>

            <p className="text-2xl text-slate-300 mb-12 max-w-3xl mx-auto font-light">
              A plataforma definitiva para <span className="text-purple-400 font-bold">agentes</span> e <span className="text-blue-400 font-bold">managers</span> que querem resultados <span className="text-pink-400 font-bold">insanos</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <Link
                to="/public/first-access"
                className="group px-10 py-5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-black text-xl rounded-2xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-110 relative overflow-hidden"
              >
                <span className="relative z-10">🔥 Começar Agora</span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              <Link
                to="/login"
                className="px-10 py-5 bg-black/50 backdrop-blur-sm text-white font-black text-xl rounded-2xl hover:bg-white/10 transition-all duration-300 border-2 border-white/20 hover:border-purple-500/50 hover:scale-105"
              >
                💎 Já sou Pro
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="p-6 bg-gradient-to-br from-blue-600/10 to-purple-600/10 backdrop-blur-sm rounded-2xl border border-blue-500/30 hover:scale-105 transition-transform duration-300">
                <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-2">10x</div>
                <div className="text-slate-300 font-semibold">Mais Produtivo</div>
              </div>
              <div className="p-6 bg-gradient-to-br from-purple-600/10 to-pink-600/10 backdrop-blur-sm rounded-2xl border border-purple-500/30 hover:scale-105 transition-transform duration-300">
                <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 mb-2">100%</div>
                <div className="text-slate-300 font-semibold">Controle Total</div>
              </div>
              <div className="p-6 bg-gradient-to-br from-pink-600/10 to-orange-600/10 backdrop-blur-sm rounded-2xl border border-pink-500/30 hover:scale-105 transition-transform duration-300">
                <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-orange-500 mb-2">∞</div>
                <div className="text-slate-300 font-semibold">Possibilidades</div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-20">
            <div className="group relative bg-gradient-to-br from-blue-600/5 to-purple-600/5 backdrop-blur-sm p-8 rounded-3xl border border-blue-500/20 hover:border-blue-500/50 transition-all duration-500 hover:scale-105 overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="text-6xl mb-6 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">📊</div>
                <h3 className="text-3xl font-black text-white mb-4">Dashboard Insano</h3>
                <p className="text-slate-300 text-lg">
                  Métricas em tempo real que vão <span className="text-blue-400 font-bold">explodir sua mente</span>. Veja seus números decolarem! 🚀
                </p>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-purple-600/5 to-pink-600/5 backdrop-blur-sm p-8 rounded-3xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-500 hover:scale-105 overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="text-6xl mb-6 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">⚡</div>
                <h3 className="text-3xl font-black text-white mb-4">Velocidade Brutal</h3>
                <p className="text-slate-300 text-lg">
                  Gerencie clientes, leads e vendas numa <span className="text-purple-400 font-bold">velocidade absurda</span>. Sem enrolação! 💨
                </p>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-pink-600/5 to-orange-600/5 backdrop-blur-sm p-8 rounded-3xl border border-pink-500/20 hover:border-pink-500/50 transition-all duration-500 hover:scale-105 overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="text-6xl mb-6 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">💰</div>
                <h3 className="text-3xl font-black text-white mb-4">Dinheiro no Bolso</h3>
                <p className="text-slate-300 text-lg">
                  Controle financeiro completo. Veja seu <span className="text-pink-400 font-bold">faturamento multiplicar</span> exponencialmente! 💸
                </p>
              </div>
            </div>
          </div>

          {/* CTA Final */}
          <div className="relative bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10 backdrop-blur-sm rounded-3xl border border-purple-500/30 p-12 text-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5 animate-pulse"></div>
            <div className="relative z-10">
              <h3 className="text-5xl font-black text-white mb-6">
                Pronto para <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">Dominar</span>?
              </h3>
              <p className="text-2xl text-slate-300 mb-8 max-w-2xl mx-auto">
                Junte-se aos melhores agentes e managers. É hora de subir de nível! 🎯
              </p>
              <Link
                to="/public/first-access"
                className="inline-block px-12 py-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-black text-2xl rounded-2xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-110"
              >
                🚀 Bora Começar!
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative container mx-auto px-6 py-8 mt-20 border-t border-white/10">
        <div className="text-center text-slate-400">
          <p>&copy; 2026 {company?.company_name || companyName}. Feito para <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 font-bold">Winners</span>.</p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
