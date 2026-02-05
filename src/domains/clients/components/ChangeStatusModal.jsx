import { useState } from 'react'
import { createPortal } from 'react-dom'
import ClientStatusService from '../services/clientStatus.service'

const ChangeStatusModal = ({ client, onClose, onSuccess }) => {
  const [selectedStatus, setSelectedStatus] = useState(client.status)
  const [reason, setReason] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Status disponíveis
  const availableStatuses = [
    {
      value: 'lead',
      label: 'Lead',
      icon: '🎯',
      color: 'bg-yellow-100 text-yellow-800 border-yellow-300'
    },
    {
      value: 'prospect',
      label: 'Prospect',
      icon: '👤',
      color: 'bg-blue-100 text-blue-800 border-blue-300'
    },
    {
      value: 'active',
      label: 'Cliente Ativo',
      icon: '✅',
      color: 'bg-green-100 text-green-800 border-green-300'
    },
    {
      value: 'at_risk',
      label: 'Em Risco',
      icon: '⚠️',
      color: 'bg-orange-100 text-orange-800 border-orange-300'
    },
    {
      value: 'inactive',
      label: 'Inativo',
      icon: '💤',
      color: 'bg-gray-100 text-gray-800 border-gray-300'
    },
    {
      value: 'discarded',
      label: 'Descartado',
      icon: '🗑️',
      color: 'bg-red-100 text-red-800 border-red-300'
    }
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (selectedStatus === client.status) {
      setError('Selecione um status diferente do atual')
      return
    }

    if (!reason.trim()) {
      setError('Por favor, informe o motivo da mudança')
      return
    }

    try {
      setLoading(true)
      setError(null)

      await ClientStatusService.changeStatus(
        client.id,
        selectedStatus,
        reason.trim()
      )

      console.log('✅ Status alterado com sucesso')
      onSuccess(selectedStatus)
      onClose()
    } catch (err) {
      console.error('❌ Erro ao alterar status:', err)
      setError(err.response?.data?.message || 'Erro ao alterar status')
    } finally {
      setLoading(false)
    }
  }

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 animate-scaleIn">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-600 text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span>🔄</span>
              <span>Mudar Status</span>
            </h2>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 px-3 py-1 rounded-lg transition-all"
            >
              ✕
            </button>
          </div>
          <p className="text-purple-100 mt-2 text-sm">
            Cliente: <strong>{client.full_name}</strong>
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          {/* Current Status */}
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 mb-1">Status Atual</p>
            <p className="font-semibold text-gray-800">
              {availableStatuses.find((s) => s.value === client.status)?.label ||
                client.status}
            </p>
          </div>

          {/* Status Selection */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Novo Status
            </label>
            <div className="grid grid-cols-2 gap-2">
              {availableStatuses.map((status) => (
                <button
                  key={status.value}
                  type="button"
                  onClick={() => setSelectedStatus(status.value)}
                  className={`border-2 rounded-lg p-3 text-left transition-all ${
                    selectedStatus === status.value
                      ? `${status.color} scale-105 shadow-md`
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  } ${
                    status.value === client.status
                      ? 'opacity-50 cursor-not-allowed'
                      : ''
                  }`}
                  disabled={status.value === client.status || loading}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{status.icon}</span>
                    <span className="font-semibold text-sm">{status.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Reason */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Motivo da Mudança *
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Explique o motivo da mudança de status..."
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              disabled={loading}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold transition-all"
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {loading ? 'Alterando...' : 'Alterar Status'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}

export default ChangeStatusModal
