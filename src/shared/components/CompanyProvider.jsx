import { useEffect } from 'react'
import { useCompanyStore } from '../stores/companyStore'

const CompanyProvider = ({ children }) => {
  const fetchCompany = useCompanyStore((state) => state.fetchCompany)
  const company = useCompanyStore((state) => state.company)

  useEffect(() => {
    // Buscar configurações da empresa se ainda não foi carregado
    if (!company) {
      fetchCompany()
    }
  }, [company, fetchCompany])

  return <>{children}</>
}

export default CompanyProvider
