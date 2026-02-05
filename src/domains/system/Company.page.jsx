import { useState, useEffect } from 'react'
import { useThemeStore } from '../../shared/stores/themeStore'
import { useCompanyStore } from '../../shared/stores/companyStore'
import CompanyService from './company.service'
import { useToast } from '../../shared/hooks/useToast'
import ToastContainer from '../../shared/components/Notification/ToastContainer'

const CompanyPage = () => {
  const theme = useThemeStore((state) => state.theme)
  const { toast, toasts, removeToast } = useToast()
  const fetchCompany = useCompanyStore((state) => state.fetchCompany)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('general')
  const [originalData, setOriginalData] = useState(null)
  const [formData, setFormData] = useState({
    company_name: '',
    trading_name: '',
    cnpj: '',
    state_registration: '',
    municipal_registration: '',
    address_zipcode: '',
    address_street: '',
    address_number: '',
    address_complement: '',
    address_neighborhood: '',
    address_city: '',
    address_state: '',
    address_country: '',
    phone: '',
    phone_secondary: '',
    whatsapp: '',
    email: '',
    email_financial: '',
    email_support: '',
    website: '',
    bank_name: '',
    bank_code: '',
    bank_agency: '',
    bank_account: '',
    bank_account_digit: '',
    pix_key: '',
    pix_key_type: '',
    tax_regime: '',
    cnae_primary: '',
    cnae_secondary: '',
    logo_url: '',
    logo_small_url: '',
    primary_color: '',
    secondary_color: '',
    timezone: '',
    date_format: '',
    currency: '',
    language: '',
    business_hours: '',
    social_facebook: '',
    social_instagram: '',
    social_linkedin: '',
    social_twitter: '',
    social_youtube: '',
    legal_representative: '',
    legal_representative_cpf: '',
    foundation_date: '',
    employee_count: '',
    terms_of_service_url: '',
    privacy_policy_url: '',
    is_active: true,
    maintenance_mode: false,
    maintenance_message: '',
    custom_settings: ''
  })

  useEffect(() => {
    loadCompanyData()
  }, [])

  const loadCompanyData = async () => {
    try {
      setLoading(true)
      const data = await CompanyService.getFull()

      // Guardar dados originais para reset
      setOriginalData(data)

      // Preencher todos os campos do form
      setFormData({
        company_name: data.company_name || '',
        trading_name: data.trading_name || '',
        cnpj: data.cnpj || '',
        state_registration: data.state_registration || '',
        municipal_registration: data.municipal_registration || '',
        address_zipcode: data.address_zipcode || '',
        address_street: data.address_street || '',
        address_number: data.address_number || '',
        address_complement: data.address_complement || '',
        address_neighborhood: data.address_neighborhood || '',
        address_city: data.address_city || '',
        address_state: data.address_state || '',
        address_country: data.address_country || '',
        phone: data.phone || '',
        phone_secondary: data.phone_secondary || '',
        whatsapp: data.whatsapp || '',
        email: data.email || '',
        email_financial: data.email_financial || '',
        email_support: data.email_support || '',
        website: data.website || '',
        bank_name: data.bank_name || '',
        bank_code: data.bank_code || '',
        bank_agency: data.bank_agency || '',
        bank_account: data.bank_account || '',
        bank_account_digit: data.bank_account_digit || '',
        pix_key: data.pix_key || '',
        pix_key_type: data.pix_key_type || '',
        tax_regime: data.tax_regime || '',
        cnae_primary: data.cnae_primary || '',
        cnae_secondary: data.cnae_secondary || '',
        logo_url: data.logo_url || '',
        logo_small_url: data.logo_small_url || '',
        primary_color: data.primary_color || '#1e40af',
        secondary_color: data.secondary_color || '#64748b',
        timezone: data.timezone || 'America/Sao_Paulo',
        date_format: data.date_format || 'DD/MM/YYYY',
        currency: data.currency || 'BRL',
        language: data.language || 'pt-BR',
        business_hours: data.business_hours || '',
        social_facebook: data.social_facebook || '',
        social_instagram: data.social_instagram || '',
        social_linkedin: data.social_linkedin || '',
        social_twitter: data.social_twitter || '',
        social_youtube: data.social_youtube || '',
        legal_representative: data.legal_representative || '',
        legal_representative_cpf: data.legal_representative_cpf || '',
        foundation_date: data.foundation_date || '',
        employee_count: data.employee_count || '',
        terms_of_service_url: data.terms_of_service_url || '',
        privacy_policy_url: data.privacy_policy_url || '',
        is_active: data.is_active !== undefined ? data.is_active : true,
        maintenance_mode: data.maintenance_mode || false,
        maintenance_message: data.maintenance_message || '',
        custom_settings: data.custom_settings || ''
      })
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
      toast.error('Erro ao carregar dados da empresa')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      setSaving(true)

      // Preparar payload completo com TODOS os campos
      const payload = {
        company_name: formData.company_name,
        trading_name: formData.trading_name,
        cnpj: formData.cnpj,
        state_registration: formData.state_registration,
        municipal_registration: formData.municipal_registration,
        address_zipcode: formData.address_zipcode,
        address_street: formData.address_street,
        address_number: formData.address_number,
        address_complement: formData.address_complement,
        address_neighborhood: formData.address_neighborhood,
        address_city: formData.address_city,
        address_state: formData.address_state,
        address_country: formData.address_country,
        phone: formData.phone,
        phone_secondary: formData.phone_secondary,
        whatsapp: formData.whatsapp,
        email: formData.email,
        email_financial: formData.email_financial,
        email_support: formData.email_support,
        website: formData.website,
        bank_name: formData.bank_name,
        bank_code: formData.bank_code,
        bank_agency: formData.bank_agency,
        bank_account: formData.bank_account,
        bank_account_digit: formData.bank_account_digit,
        pix_key: formData.pix_key,
        pix_key_type: formData.pix_key_type,
        tax_regime: formData.tax_regime,
        cnae_primary: formData.cnae_primary,
        cnae_secondary: formData.cnae_secondary,
        logo_url: formData.logo_url,
        logo_small_url: formData.logo_small_url,
        primary_color: formData.primary_color,
        secondary_color: formData.secondary_color,
        timezone: formData.timezone,
        date_format: formData.date_format,
        currency: formData.currency,
        language: formData.language,
        business_hours: formData.business_hours,
        social_facebook: formData.social_facebook,
        social_instagram: formData.social_instagram,
        social_linkedin: formData.social_linkedin,
        social_twitter: formData.social_twitter,
        social_youtube: formData.social_youtube,
        legal_representative: formData.legal_representative,
        legal_representative_cpf: formData.legal_representative_cpf,
        foundation_date: formData.foundation_date,
        employee_count: formData.employee_count,
        terms_of_service_url: formData.terms_of_service_url,
        privacy_policy_url: formData.privacy_policy_url,
        is_active: formData.is_active,
        maintenance_mode: formData.maintenance_mode,
        maintenance_message: formData.maintenance_message,
        custom_settings: formData.custom_settings
      }

      console.log('Enviando payload completo:', payload)

      await CompanyService.update(payload)
      toast.success('Dados atualizados com sucesso!')

      // Atualizar store global
      await fetchCompany()

      // Recarregar dados
      await loadCompanyData()
    } catch (error) {
      console.error('Erro ao salvar:', error)
      toast.error(error.response?.data?.message || 'Erro ao salvar dados')
    } finally {
      setSaving(false)
    }
  }

  const tabs = [
    { id: 'general', label: '🏢 Geral', icon: '🏢' },
    { id: 'address', label: '📍 Endereço', icon: '📍' },
    { id: 'contact', label: '📞 Contato', icon: '📞' },
    { id: 'visual', label: '🎨 Visual', icon: '🎨' },
    { id: 'social', label: '🌐 Redes Sociais', icon: '🌐' },
    { id: 'maintenance', label: '🔧 Manutenção', icon: '🔧' }
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>Carregando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className={`text-4xl font-black mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          Configurações da Empresa
        </h1>
        <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
          Gerencie todas as informações e configurações da sua empresa
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 rounded-xl font-bold text-sm whitespace-nowrap transition-all duration-300 ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : theme === 'dark'
                ? 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Form */}
      <form onSubmit={handleSave}>
        <div className={`rounded-2xl p-8 ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} shadow-xl`}>

          {/* Tab: Geral */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              <h2 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Informações Gerais
              </h2>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Razão Social *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company_name}
                    onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Nome Fantasia *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.trading_name}
                    onChange={(e) => setFormData({ ...formData, trading_name: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    CNPJ
                  </label>
                  <input
                    type="text"
                    value={formData.cnpj}
                    onChange={(e) => setFormData({ ...formData, cnpj: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    placeholder="00.000.000/0000-00"
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Inscrição Estadual
                  </label>
                  <input
                    type="text"
                    value={formData.state_registration}
                    onChange={(e) => setFormData({ ...formData, state_registration: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tab: Endereço */}
          {activeTab === 'address' && (
            <div className="space-y-6">
              <h2 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Endereço
              </h2>

              <div className="grid grid-cols-3 gap-6">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    CEP
                  </label>
                  <input
                    type="text"
                    value={formData.address_zipcode}
                    onChange={(e) => setFormData({ ...formData, address_zipcode: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    placeholder="00000-000"
                  />
                </div>

                <div className="col-span-2">
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Rua/Avenida
                  </label>
                  <input
                    type="text"
                    value={formData.address_street}
                    onChange={(e) => setFormData({ ...formData, address_street: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Número
                  </label>
                  <input
                    type="text"
                    value={formData.address_number}
                    onChange={(e) => setFormData({ ...formData, address_number: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Complemento
                  </label>
                  <input
                    type="text"
                    value={formData.address_complement}
                    onChange={(e) => setFormData({ ...formData, address_complement: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Bairro
                  </label>
                  <input
                    type="text"
                    value={formData.address_neighborhood}
                    onChange={(e) => setFormData({ ...formData, address_neighborhood: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Cidade
                  </label>
                  <input
                    type="text"
                    value={formData.address_city}
                    onChange={(e) => setFormData({ ...formData, address_city: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    Estado
                  </label>
                  <input
                    type="text"
                    value={formData.address_state}
                    onChange={(e) => setFormData({ ...formData, address_state: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    maxLength="2"
                    placeholder="SP"
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    País
                  </label>
                  <input
                    type="text"
                    value={formData.address_country}
                    onChange={(e) => setFormData({ ...formData, address_country: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tab: Contato */}
          {activeTab === 'contact' && (
            <div className="space-y-6">
              <h2 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Informações de Contato
              </h2>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    📞 Telefone Principal
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    placeholder="(11) 3000-0000"
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    📞 Telefone Secundário
                  </label>
                  <input
                    type="tel"
                    value={formData.phone_secondary}
                    onChange={(e) => setFormData({ ...formData, phone_secondary: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    placeholder="(11) 3000-0001"
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    📱 WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    placeholder="(11) 99999-0000"
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    🌐 Website
                  </label>
                  <input
                    type="url"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    placeholder="https://sistemacap.com.br"
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    📧 Email Principal
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    placeholder="contato@sistemacap.com.br"
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    💰 Email Financeiro
                  </label>
                  <input
                    type="email"
                    value={formData.email_financial}
                    onChange={(e) => setFormData({ ...formData, email_financial: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    placeholder="financeiro@sistemacap.com.br"
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    🛟 Email Suporte
                  </label>
                  <input
                    type="email"
                    value={formData.email_support}
                    onChange={(e) => setFormData({ ...formData, email_support: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    placeholder="suporte@sistemacap.com.br"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tab: Visual */}
          {activeTab === 'visual' && (
            <div className="space-y-6">
              <h2 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Identidade Visual
              </h2>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    🖼️ URL Logo Principal
                  </label>
                  <input
                    type="url"
                    value={formData.logo_url}
                    onChange={(e) => setFormData({ ...formData, logo_url: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                  {formData.logo_url && (
                    <img src={formData.logo_url} alt="Logo" className="mt-3 max-h-20 rounded-lg" />
                  )}
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    🔹 URL Logo Pequena
                  </label>
                  <input
                    type="url"
                    value={formData.logo_small_url}
                    onChange={(e) => setFormData({ ...formData, logo_small_url: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                  {formData.logo_small_url && (
                    <img src={formData.logo_small_url} alt="Logo pequena" className="mt-3 max-h-12 rounded-lg" />
                  )}
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    🎨 Cor Primária
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="color"
                      value={formData.primary_color}
                      onChange={(e) => setFormData({ ...formData, primary_color: e.target.value })}
                      className="w-20 h-12 rounded-lg cursor-pointer"
                    />
                    <input
                      type="text"
                      value={formData.primary_color}
                      onChange={(e) => setFormData({ ...formData, primary_color: e.target.value })}
                      className={`flex-1 px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                      placeholder="#1e40af"
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    🎨 Cor Secundária
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="color"
                      value={formData.secondary_color}
                      onChange={(e) => setFormData({ ...formData, secondary_color: e.target.value })}
                      className="w-20 h-12 rounded-lg cursor-pointer"
                    />
                    <input
                      type="text"
                      value={formData.secondary_color}
                      onChange={(e) => setFormData({ ...formData, secondary_color: e.target.value })}
                      className={`flex-1 px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                      placeholder="#64748b"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab: Redes Sociais */}
          {activeTab === 'social' && (
            <div className="space-y-6">
              <h2 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Redes Sociais
              </h2>

              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    📘 Facebook
                  </label>
                  <input
                    type="url"
                    value={formData.social_facebook}
                    onChange={(e) => setFormData({ ...formData, social_facebook: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    placeholder="https://facebook.com/sistemacap"
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    📸 Instagram
                  </label>
                  <input
                    type="url"
                    value={formData.social_instagram}
                    onChange={(e) => setFormData({ ...formData, social_instagram: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    placeholder="https://instagram.com/sistemacap"
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    💼 LinkedIn
                  </label>
                  <input
                    type="url"
                    value={formData.social_linkedin}
                    onChange={(e) => setFormData({ ...formData, social_linkedin: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    placeholder="https://linkedin.com/company/sistemacap"
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    🐦 Twitter / X
                  </label>
                  <input
                    type="url"
                    value={formData.social_twitter}
                    onChange={(e) => setFormData({ ...formData, social_twitter: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    placeholder="https://twitter.com/sistemacap"
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                    📺 YouTube
                  </label>
                  <input
                    type="url"
                    value={formData.social_youtube}
                    onChange={(e) => setFormData({ ...formData, social_youtube: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                    placeholder="https://youtube.com/@sistemacap"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tab: Manutenção */}
          {activeTab === 'maintenance' && (
            <div className="space-y-6">
              <h2 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Modo Manutenção
              </h2>

              <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-orange-900/30 border border-orange-800' : 'bg-orange-50 border border-orange-200'}`}>
                <p className={`text-sm ${theme === 'dark' ? 'text-orange-300' : 'text-orange-800'}`}>
                  ⚠️ Ativar o modo manutenção irá bloquear o acesso de todos os usuários ao sistema
                </p>
              </div>

              <div className="flex items-center gap-4">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.maintenance_mode}
                    onChange={(e) => setFormData({ ...formData, maintenance_mode: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>
                <span className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {formData.maintenance_mode ? '🔧 Modo Manutenção Ativado' : '✅ Sistema Online'}
                </span>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                  Mensagem de Manutenção
                </label>
                <textarea
                  value={formData.maintenance_message}
                  onChange={(e) => setFormData({ ...formData, maintenance_message: e.target.value })}
                  rows="4"
                  className={`w-full px-4 py-3 rounded-lg border ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  placeholder="Sistema em manutenção. Voltamos em breve!"
                />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 mt-8 pt-6 border-t border-slate-700">
            <button
              type="button"
              onClick={loadCompanyData}
              className={`px-6 py-3 rounded-lg font-medium ${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'}`}
              disabled={saving}
            >
              🔄 Resetar
            </button>
            <button
              type="submit"
              disabled={saving}
              className={`flex-1 px-6 py-3 rounded-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg ${saving ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {saving ? '⏳ Salvando...' : '💾 Salvar Alterações'}
            </button>
          </div>
        </div>
      </form>

      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  )
}

export default CompanyPage
