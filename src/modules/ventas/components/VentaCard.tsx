import { ShoppingCart, Check, X } from 'lucide-react'

interface VentaCardProps {
  venta: {
    id: number
    numero: string
    cliente_nombre: string | null
    estado: string
    estado_display: string
    total: number
    total_items: number
    created_at: string
  }
  onVer: (id: number) => void
}

const estadoColors: Record<string, string> = {
  borrador: 'bg-gray-100 text-gray-600 border-gray-200',
  completada: 'bg-green-100 text-green-700 border-green-200',
  anulada: 'bg-red-100 text-red-600 border-red-200',
}

export default function VentaCard({ venta, onVer }: VentaCardProps) {
  return (
    <div
      className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-sm transition-shadow cursor-pointer"
      onClick={() => onVer(venta.id)}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-medium text-gray-900">{venta.numero}</p>
          <p className="text-sm text-gray-500">
            {venta.cliente_nombre || 'Cliente general'}
          </p>
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${estadoColors[venta.estado]}`}>
          {venta.estado_display}
        </span>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <p className="text-xl font-semibold text-gray-900">
            ${Number(venta.total).toLocaleString('es-CO')}
          </p>
          <p className="text-xs text-gray-400 mt-0.5">
            {venta.total_items} producto{venta.total_items !== 1 ? 's' : ''}
          </p>
        </div>
        <p className="text-xs text-gray-400">
          {new Date(venta.created_at).toLocaleDateString('es-CO')}
        </p>
      </div>
    </div>
  )
}