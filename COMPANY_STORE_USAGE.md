# 🏢 Company Store - Como Usar

Store global com configurações da empresa vindas do backend.

## 📦 Store criada: `companyStore.js`

Busca dados de: `GET /api/v1/company/public`

## 🎯 Como Usar em Qualquer Componente

```javascript
import { useCompanyStore } from '../../shared/stores/companyStore'

const MeuComponente = () => {
  // Pegar o objeto completo
  const company = useCompanyStore((state) => state.company)

  // Ou usar helpers específicos
  const companyName = useCompanyStore((state) => state.getCompanyName())
  const logo = useCompanyStore((state) => state.getLogo())
  const logoSmall = useCompanyStore((state) => state.getLogoSmall())
  const primaryColor = useCompanyStore((state) => state.getPrimaryColor())
  const contact = useCompanyStore((state) => state.getContact())
  const socialMedia = useCompanyStore((state) => state.getSocialMedia())

  return (
    <div>
      <h1>{companyName}</h1>
      <img src={logo} alt={companyName} />
      <p>Email: {contact.email}</p>
      <p>WhatsApp: {contact.whatsapp}</p>
    </div>
  )
}
```

## 🔧 Dados Disponíveis

```javascript
company: {
  company_name: "Sistema CAP - Cobrança e Análise de Pagamentos LTDA",
  trading_name: "CAP Cobranças",
  phone: "(11) 3000-0000",
  whatsapp: "(11) 99999-0000",
  email: "contato@sistemacap.com.br",
  website: "https://sistemacap.com.br",
  address_city: "São Paulo",
  address_state: "SP",
  address_country: "Brasil",
  logo_url: "https://via.placeholder.com/200x80?text=CAP+Logo",
  logo_small_url: "https://via.placeholder.com/32x32?text=C",
  primary_color: "#1e40af",
  secondary_color: "#64748b",
  timezone: "America/Sao_Paulo",
  date_format: "DD/MM/YYYY",
  currency: "BRL",
  language: "pt-BR",
  business_hours: "{...}",
  social_facebook: "https://facebook.com/sistemacap",
  social_instagram: "https://instagram.com/sistemacap",
  social_linkedin: "https://linkedin.com/company/sistemacap",
  social_twitter: null,
  social_youtube: null,
  maintenance_mode: false,
  maintenance_message: null
}
```

## 🎨 Helpers Disponíveis

```javascript
// Nome da empresa
getCompanyName() // "CAP Cobranças"

// Logos
getLogo() // URL do logo principal
getLogoSmall() // URL do logo pequeno

// Cores
getPrimaryColor() // "#1e40af"
getSecondaryColor() // "#64748b"

// Contato
getContact() // { phone, whatsapp, email, website }

// Redes Sociais
getSocialMedia() // { facebook, instagram, linkedin, twitter, youtube }

// Modo Manutenção
isMaintenanceMode() // true/false
getMaintenanceMessage() // "Sistema em manutenção"
```

## 🚀 Já Implementado

✅ **Landing Page** - Logo e nome da empresa no header e footer
✅ **Sidebar** - Logo da empresa no topo do menu
✅ **CompanyProvider** - Busca automática ao iniciar a aplicação
✅ **Persistência** - Dados salvos no localStorage via Zustand

## 💡 Exemplos de Uso

### Footer com dados da empresa
```javascript
const Footer = () => {
  const company = useCompanyStore((state) => state.company)
  const contact = useCompanyStore((state) => state.getContact())

  return (
    <footer>
      <p>&copy; 2026 {company?.company_name}</p>
      <p>Contato: {contact.email}</p>
    </footer>
  )
}
```

### Card de contato
```javascript
const ContactCard = () => {
  const contact = useCompanyStore((state) => state.getContact())
  const socialMedia = useCompanyStore((state) => state.getSocialMedia())

  return (
    <div>
      <h2>Fale Conosco</h2>
      <p>📞 {contact.phone}</p>
      <p>📱 {contact.whatsapp}</p>
      <p>📧 {contact.email}</p>
      <a href={socialMedia.instagram}>Instagram</a>
    </div>
  )
}
```

### Usar cores primárias
```javascript
const Button = () => {
  const primaryColor = useCompanyStore((state) => state.getPrimaryColor())

  return (
    <button style={{ backgroundColor: primaryColor }}>
      Clique aqui
    </button>
  )
}
```

---

**Pronto!** Agora qualquer componente pode acessar as configurações globais da empresa! 🎉
