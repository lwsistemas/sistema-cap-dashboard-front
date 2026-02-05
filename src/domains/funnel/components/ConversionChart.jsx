/**
 * Gráfico visual de funil de conversão
 */
const ConversionChart = ({ stages, theme }) => {
  if (!stages || stages.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className={theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}>
          Sem dados para exibir
        </p>
      </div>
    )
  }

  const maxLeads = Math.max(...stages.map((s) => s.leads_count || 0))

  return (
    <div className="space-y-4">
      {stages.map((stage, index) => {
        const leadsCount = stage.leads_count || 0
        const percentage = maxLeads > 0 ? (leadsCount / maxLeads) * 100 : 0
        const conversionFromPrevious =
          index > 0 && stages[index - 1].leads_count
            ? ((leadsCount / stages[index - 1].leads_count) * 100).toFixed(1)
            : 100

        return (
          <div key={stage.id || index}>
            {/* Stage Info */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <p className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                  {stage.name}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
                  {leadsCount} leads
                </p>
                {index > 0 && (
                  <p
                    className={`text-sm font-semibold ${
                      conversionFromPrevious >= 50 ? 'text-green-500' : conversionFromPrevious >= 25 ? 'text-yellow-500' : 'text-red-500'
                    }`}
                  >
                    {conversionFromPrevious}% ↓
                  </p>
                )}
              </div>
            </div>

            {/* Bar */}
            <div
              className={`h-12 rounded-lg transition-all ${
                theme === 'dark' ? 'bg-slate-700' : 'bg-gray-200'
              } overflow-hidden relative`}
            >
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-500 flex items-center justify-center text-white font-bold"
                style={{ width: `${percentage}%` }}
              >
                {percentage > 10 && `${leadsCount}`}
              </div>
            </div>

            {/* Arrow */}
            {index < stages.length - 1 && (
              <div className="flex justify-center py-2">
                <span className="text-2xl">↓</span>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default ConversionChart
