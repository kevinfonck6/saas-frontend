import { useEffect, useState } from 'react'
import { X, Zap } from 'lucide-react'

interface PlanLimitDetail {
  error: string
  limit: number
  current: number
  upgrade_required: boolean
}

export default function PlanLimitModal() {
  const [visible, setVisible] = useState(false)
  const [detail, setDetail] = useState<PlanLimitDetail | null>(null)

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<PlanLimitDetail>
      setDetail(custom.detail)
      setVisible(true)
    }

    window.addEventListener('plan-limit-reached', handler)
    return () => window.removeEventListener('plan-limit-reached', handler)
  }, [])

  if (!visible || !detail) return null

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 text-center">
        <button
          onClick={() => setVisible(false)}
          className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X size={16} />
        </button>

        <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center mx-auto mb-4">
          <Zap size={24} className="text-amber-500" />
        </div>

        <h2 className="font-semibold text-gray-900 mb-2">
          Límite alcanzado
        </h2>
        <p className="text-sm text-gray-500 mb-2">
          {detail.error}
        </p>
        <p className="text-xs text-gray-400 mb-6">
          Usando {detail.current} de {detail.limit} disponibles en tu plan actual.
        </p>

        <div className="space-y-2">
          <button className="w-full bg-indigo-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
            Ver planes disponibles
          </button>
          <button
            onClick={() => setVisible(false)}
            className="w-full border border-gray-200 text-gray-600 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  )
}