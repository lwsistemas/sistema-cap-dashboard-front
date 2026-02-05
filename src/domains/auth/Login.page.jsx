import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Input from '../../shared/components/UI/Input'
import Button from '../../shared/components/UI/Button'
import { useAuthStore } from '../../shared/stores/authStore'
import AuthService from './auth.service'

const LoginPage = () => {
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value })
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' })
    }
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.email) {
      newErrors.email = 'Email é obrigatório'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email inválido'
    }

    if (!formData.password) {
      newErrors.password = 'Senha é obrigatória'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Senha deve ter no mínimo 6 caracteres'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validate()) return

    setLoading(true)

    try {
      // Chama API real
      const { user, token } = await AuthService.login({
        email: formData.email,
        password: formData.password
      })

      // Faz login no store
      login(user, token)

      // Redireciona para dashboard
      navigate('/dashboard')
    } catch (error) {
      setLoading(false)

      // Trata erros
      if (error.message) {
        setErrors({
          password: error.message || 'Erro ao fazer login. Verifique suas credenciais.'
        })
      } else {
        setErrors({
          password: 'Erro ao conectar com o servidor. Tente novamente.'
        })
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
      {/* Background decorativo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Card de Login */}
        <div className="bg-white rounded-2xl shadow-2xl border-2 border-slate-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-center">
            <h1 className="text-3xl font-bold text-white mb-2">
              CAP<span className="text-blue-200">SYSTEM</span>
            </h1>
            <p className="text-blue-100 text-sm">Sistema de Gestão de Captação</p>
          </div>

          {/* Form */}
          <div className="p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Bem-vindo de volta</h2>
            <p className="text-slate-500 mb-6">Entre com suas credenciais para acessar</p>

            <form onSubmit={handleSubmit}>
              <Input
                label="Email"
                type="email"
                placeholder="seu@email.com"
                value={formData.email}
                onChange={handleChange('email')}
                error={errors.email}
                required
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                }
              />

              <Input
                label="Senha"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange('password')}
                error={errors.password}
                required
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                }
              />

              <div className="flex items-center justify-between mb-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 border-2 border-slate-300 rounded text-blue-600 focus:ring-2 focus:ring-blue-200"
                  />
                  <span className="text-sm text-slate-600 font-medium">Lembrar-me</span>
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                >
                  Esqueci minha senha
                </Link>
              </div>

              <Button
                type="submit"
                variant="primary"
                fullWidth
                loading={loading}
              >
                Entrar no Sistema
              </Button>
            </form>
          </div>

          {/* Footer */}
          <div className="bg-slate-50 px-8 py-4 border-t border-slate-200">
            <p className="text-center text-sm text-slate-600">
              Sistema protegido • <span className="font-semibold">v2.0</span>
            </p>
          </div>
        </div>

        {/* Info adicional */}
        <div className="mt-6 text-center">
          <p className="text-slate-300 text-sm">
            © 2024 CAPSYSTEM. Todos os direitos reservados.
          </p>
          <p className="text-slate-400 text-xs mt-2">
            by LW SISTEMAS
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
