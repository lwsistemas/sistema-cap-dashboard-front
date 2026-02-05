/**
 * Tabela de métricas detalhadas por etapa
 */
const StageMetrics = ({ stages, conversionRates, theme }) => {
  if (!stages || stages.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className={theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}>
          Sem dados para exibir
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className={`border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
            <th className={`text-left py-3 px-4 text-sm font-semibold ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
              Etapa
            </th>
            <th className={`text-center py-3 px-4 text-sm font-semibold ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
              Leads
            </th>
            <th className={`text-center py-3 px-4 text-sm font-semibold ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
              Conversão
            </th>
            <th className={`text-center py-3 px-4 text-sm font-semibold ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
              Tempo Médio
            </th>
            <th className={`text-center py-3 px-4 text-sm font-semibold ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {stages.map((stage, index) => {
            const leadsCount = stage.leads_count || 0
            const conversionRate = stage.conversion_rate || 0
            const avgDuration = stage.avg_duration_days || stage.duration_days || 0

            // Status baseado na conversão
            let statusIcon = '⚪'
            let statusText = 'Normal'
            let statusColor = theme === 'dark' ? 'text-slate-400' : 'text-gray-600'

            if (conversionRate >= 70) {
              statusIcon = '🟢'
              statusText = 'Excelente'
              statusColor = 'text-green-500'
            } else if (conversionRate >= 40) {
              statusIcon = '🟡'
              statusText = 'Bom'
              statusColor = 'text-yellow-500'
            } else if (conversionRate > 0) {
              statusIcon = '🔴'
              statusText = 'Atenção'
              statusColor = 'text-red-500'
            }

            return (
              <tr
                key={stage.id || index}
                className={`border-b ${theme === 'dark' ? 'border-slate-700 hover:bg-slate-700' : 'border-gray-100 hover:bg-gray-50'} transition-colors`}
              >
                {/* Etapa */}
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </div>
                    <p className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                      {stage.name}
                    </p>
                  </div>
                </td>

                {/* Leads */}
                <td className={`text-center py-4 px-4 font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                  {leadsCount}
                </td>

                {/* Conversão */}
                <td className="text-center py-4 px-4">
                  <span className={`font-bold ${conversionRate >= 50 ? 'text-green-500' : conversionRate >= 25 ? 'text-yellow-500' : 'text-red-500'}`}>
                    {conversionRate}%
                  </span>
                </td>

                {/* Tempo Médio */}
                <td className={`text-center py-4 px-4 ${theme === 'dark' ? 'text-slate-300' : 'text-gray-700'}`}>
                  {avgDuration} dias
                </td>

                {/* Status */}
                <td className="text-center py-4 px-4">
                  <span className={`flex items-center justify-center gap-2 ${statusColor}`}>
                    <span>{statusIcon}</span>
                    <span className="font-semibold text-sm">{statusText}</span>
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      {/* Footer Summary */}
      <div className={`mt-6 p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
              Total de Etapas
            </p>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
              {stages.length}
            </p>
          </div>
          <div>
            <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
              Total de Leads
            </p>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
              {stages.reduce((sum, s) => sum + (s.leads_count || 0), 0)}
            </p>
          </div>
          <div>
            <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
              Conversão Média
            </p>
            <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
              {(stages.reduce((sum, s) => sum + (s.conversion_rate || 0), 0) / stages.length).toFixed(1)}%
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StageMetrics
