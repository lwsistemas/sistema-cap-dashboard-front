import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useThemeStore } from '../../shared/stores/themeStore'
import { useToast } from '../../shared/hooks/useToast'
import ToastContainer from '../../shared/components/Notification/ToastContainer'

const FirstAccessPage = () => {
  const navigate = useNavigate()
  const theme = useThemeStore((state) => state.theme)
  const { toast, toasts, removeToast } = useToast()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    cpf: '',
    token: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [tokenDigits, setTokenDigits] = useState(['', '', '', '', '', ''])
  const inputRefs = useRef([])

  // Função para lidar com inputs do código
  const handleTokenInput = (index, value) => {
    if (!/^\d*$/.test(value)) return // Só aceita números

    const newDigits = [...tokenDigits]
    newDigits[index] = value

    setTokenDigits(newDigits)
    setFormData({ ...formData, token: newDigits.join('') })

    // Auto-focus no próximo input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  // Função para lidar com backspace
  const handleTokenKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !tokenDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  // Função para lidar com paste
  const handleTokenPaste = (e) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').slice(0, 6)
    if (!/^\d+$/.test(pastedData)) return

    const newDigits = pastedData.split('')
    while (newDigits.length < 6) newDigits.push('')

    setTokenDigits(newDigits)
    setFormData({ ...formData, token: newDigits.join('') })

    // Focus no último input preenchido
    const lastIndex = Math.min(pastedData.length, 5)
    inputRefs.current[lastIndex]?.focus()
  }

  // Step 1: Validar dados e enviar código
  const handleValidate = async (e) => {
    e.preventDefault()

    if (!formData.fullName || !formData.email || !formData.cpf) {
      toast.error('Preencha todos os campos obrigatórios')
      return
    }

    try {
      setLoading(true)
      const response = await fetch('http://localhost:3000/api/v1/first-access/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          cpf: formData.cpf
        })
      })

      const data = await response.json()

      if (response.ok) {
        toast.success(data.message || 'Código enviado com sucesso!')
        setStep(2)
      } else {
        toast.error(data.message || 'Erro ao validar dados')
      }
    } catch (error) {
      console.error('Erro:', error)
      toast.error('Erro ao conectar com o servidor')
    } finally {
      setLoading(false)
    }
  }

  // Step 2: Verificar código e definir senha
  const handleChangePassword = async (e) => {
    e.preventDefault()

    if (!formData.token || !formData.newPassword || !formData.confirmPassword) {
      toast.error('Preencha todos os campos')
      return
    }

    if (formData.newPassword !== formData.confirmPassword) {
      toast.error('As senhas não conferem!')
      return
    }

    if (formData.newPassword.length < 8) {
      toast.error('A senha deve ter no mínimo 8 caracteres')
      return
    }

    try {
      setLoading(true)
      const response = await fetch('http://localhost:3000/api/v1/first-access/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          cpf: formData.cpf,
          token: formData.token,
          newPassword: formData.newPassword
        })
      })

      const data = await response.json()

      if (response.ok) {
        toast.success(data.message || 'Senha definida com sucesso!')
        setTimeout(() => navigate('/login'), 2000)
      } else {
        toast.error(data.message || 'Código inválido ou expirado')
      }
    } catch (error) {
      console.error('Erro:', error)
      toast.error('Erro ao conectar com o servidor')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-slate-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} flex items-center justify-center p-4`}>
      <div className={`w-full max-w-2xl ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-2xl shadow-2xl overflow-hidden`}>
        {/* Header com progresso */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-8">
          <h1 className="text-3xl font-black text-white mb-4">🚀 Ative sua Conta!</h1>
          <p className="text-blue-100 mb-6">Complete os dados e defina sua senha</p>

          {/* Progress bar */}
          <div className="flex items-center gap-2">
            {[1, 2].map((s) => (
              <div key={s} className="flex-1">
                <div className={`h-2 rounded-full transition-all duration-300 ${
                  s <= step ? 'bg-white' : 'bg-white/30'
                }`}></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-xs text-white">Validar Dados</span>
            <span className="text-xs text-white">Definir Senha</span>
          </div>
        </div>

        {/* Step 1: Validar Dados */}
        {step === 1 && (
          <form onSubmit={handleValidate} className="p-8">
            <div className="space-y-4 animate-fade-in">
              <h2 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Confirme seus Dados
              </h2>

              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                  Nome Completo *
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  placeholder="João Silva"
                  disabled={loading}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  placeholder="joao@exemplo.com"
                  disabled={loading}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Telefone
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    placeholder="(11) 99999-9999"
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    CPF *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.cpf}
                    onChange={(e) => setFormData({ ...formData, cpf: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    placeholder="000.000.000-00"
                    disabled={loading}
                  />
                </div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-blue-900/30 border border-blue-800' : 'bg-blue-50 border border-blue-200'}`}>
                <p className={`text-sm ${theme === 'dark' ? 'text-blue-300' : 'text-blue-800'}`}>
                  ℹ️ Um código de verificação será enviado para seu WhatsApp
                </p>
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button
                type="submit"
                disabled={loading}
                className={`flex-1 px-6 py-3 rounded-lg font-medium bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? '⏳ Enviando...' : '📱 Enviar Código'}
              </button>
            </div>
          </form>
        )}

        {/* Step 2: Definir Senha */}
        {step === 2 && (
          <form onSubmit={handleChangePassword} className="p-8">
            <div className="space-y-4 animate-fade-in">
              <h2 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Defina sua Senha
              </h2>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-green-900/30 border border-green-800' : 'bg-green-50 border border-green-200'}`}>
                <p className={`text-sm ${theme === 'dark' ? 'text-green-300' : 'text-green-800'}`}>
                  ✅ Código enviado! Verifique seu WhatsApp
                </p>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 text-center ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                  Código de Verificação *
                </label>
                <div className="flex justify-center gap-3" onPaste={handleTokenPaste}>
                  {tokenDigits.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => (inputRefs.current[index] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength="1"
                      value={digit}
                      onChange={(e) => handleTokenInput(index, e.target.value)}
                      onKeyDown={(e) => handleTokenKeyDown(index, e)}
                      className={`w-14 h-16 text-center text-3xl font-black rounded-xl border-2 transition-all duration-200 ${
                        digit
                          ? theme === 'dark'
                            ? 'bg-slate-700 border-purple-500 text-white'
                            : 'bg-white border-purple-500 text-gray-900'
                          : theme === 'dark'
                          ? 'bg-slate-700 border-slate-600 text-white hover:border-slate-500'
                          : 'bg-white border-gray-300 text-gray-900 hover:border-gray-400'
                      } focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                      disabled={loading}
                    />
                  ))}
                </div>
                <p className={`text-xs text-center mt-3 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>
                  💡 Cole o código direto ou digite dígito por dígito
                </p>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                  Nova Senha *
                </label>
                <input
                  type="password"
                  required
                  value={formData.newPassword}
                  onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                  className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  placeholder="••••••••"
                  disabled={loading}
                />
                <p className={`text-xs mt-1 ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>
                  Mínimo de 8 caracteres
                </p>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                  Confirmar Senha *
                </label>
                <input
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  placeholder="••••••••"
                  disabled={loading}
                />
              </div>

              {/* Password strength indicator */}
              {formData.newPassword && (
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <div className={`h-1 flex-1 rounded ${formData.newPassword.length >= 8 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <div className={`h-1 flex-1 rounded ${formData.newPassword.length >= 12 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <div className={`h-1 flex-1 rounded ${/[A-Z]/.test(formData.newPassword) && /[0-9]/.test(formData.newPassword) ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                  </div>
                  <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-gray-500'}`}>
                    Força da senha: {
                      formData.newPassword.length >= 12 && /[A-Z]/.test(formData.newPassword) && /[0-9]/.test(formData.newPassword)
                        ? '💪 Forte'
                        : formData.newPassword.length >= 8
                        ? '👍 Média'
                        : '👎 Fraca'
                    }
                  </p>
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-8">
              <button
                type="button"
                onClick={() => setStep(1)}
                disabled={loading}
                className={`flex-1 px-6 py-3 rounded-lg font-medium ${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'} ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                Voltar
              </button>
              <button
                type="submit"
                disabled={loading}
                className={`flex-1 px-6 py-3 rounded-lg font-medium bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:shadow-lg ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? '⏳ Ativando...' : '✅ Ativar Conta'}
              </button>
            </div>
          </form>
        )}

        {/* Footer */}
        <div className={`p-6 text-center ${theme === 'dark' ? 'bg-slate-700/50' : 'bg-gray-50'}`}>
          <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
            Já tem uma conta?{' '}
            <button
              onClick={() => navigate('/login')}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Faça login
            </button>
          </p>
        </div>
      </div>

      {/* Toast Container */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  )
}

export default FirstAccessPage
