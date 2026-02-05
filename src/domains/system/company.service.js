import httpService from '../../shared/services/http.service'

const CompanyService = {
  // Buscar dados completos da empresa
  getFull: async () => {
    const response = await httpService.get('/company/full')
    return response.data
  },

  // Atualizar dados da empresa
  update: async (data) => {
    const response = await httpService.put('/company', data)
    return response.data
  },

  // Buscar dados públicos
  getPublic: async () => {
    const response = await httpService.get('/company/public')
    return response.data
  }
}

export default CompanyService
