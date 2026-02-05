/**
 * Card de Etapa no Builder (drag & drop enabled)
 */
const StageCard = ({
  stage,
  index,
  totalStages,
  theme,
  onEdit,
  onDelete,
  onDragStart,
  onDragOver,
  onDrop
}) => {
  return (
    <div
      draggable
      onDragStart={() => onDragStart(stage)}
      onDragOver={onDragOver}
      onDrop={() => onDrop(stage)}
      className={`rounded-lg shadow-sm p-6 cursor-move transition-all hover:shadow-lg ${
        theme === 'dark' ? 'bg-slate-800 hover:bg-slate-750' : 'bg-white hover:bg-gray-50'
      }`}
    >
      <div className="flex items-start justify-between">
        {/* Info */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            {/* Drag Handle */}
            <span className={`text-2xl ${theme === 'dark' ? 'text-slate-600' : 'text-gray-400'}`}>
              ⋮⋮
            </span>

            {/* Order Badge */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
              {index + 1}
            </div>

            {/* Name */}
            <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
              {stage.name}
            </h3>
          </div>

          {/* Description */}
          {stage.description && (
            <p className={`ml-16 text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-gray-600'}`}>
              {stage.description}
            </p>
          )}

          {/* Stats */}
          <div className="ml-16 mt-4 flex gap-4">
            {stage.duration_days && (
              <div
                className={`px-3 py-1 rounded-lg text-sm ${
                  theme === 'dark' ? 'bg-slate-700 text-slate-300' : 'bg-gray-100 text-gray-700'
                }`}
              >
                ⏱️ {stage.duration_days} dias
              </div>
            )}

            {stage.conversion_rate !== undefined && (
              <div
                className={`px-3 py-1 rounded-lg text-sm ${
                  theme === 'dark' ? 'bg-slate-700 text-slate-300' : 'bg-gray-100 text-gray-700'
                }`}
              >
                📈 {stage.conversion_rate}% conversão
              </div>
            )}

            {stage.leads_count !== undefined && (
              <div
                className={`px-3 py-1 rounded-lg text-sm ${
                  theme === 'dark' ? 'bg-slate-700 text-slate-300' : 'bg-gray-100 text-gray-700'
                }`}
              >
                👥 {stage.leads_count} leads
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={onEdit}
            className={`p-2 rounded-lg transition-colors ${
              theme === 'dark' ? 'hover:bg-slate-700 text-blue-400' : 'hover:bg-gray-100 text-blue-600'
            }`}
          >
            ✏️
          </button>

          <button
            onClick={() => {
              if (confirm(`Tem certeza que deseja deletar a etapa "${stage.name}"?`)) {
                onDelete(stage.id)
              }
            }}
            className={`p-2 rounded-lg transition-colors ${
              theme === 'dark' ? 'hover:bg-slate-700 text-red-400' : 'hover:bg-gray-100 text-red-600'
            }`}
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  )
}

export default StageCard
