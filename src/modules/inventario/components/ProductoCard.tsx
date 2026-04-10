import { Producto } from '../../../types/api'
import { Pencil, Trash2, AlertTriangle } from 'lucide-react'

interface ProductoCardProps {
  producto: Producto
  onEditar: (producto: Producto) => void
  onEliminar: (id: number) => void
}

export default function ProductoCard({ producto, onEditar, onEliminar }: ProductoCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-900 truncate">{producto.nombre}</h3>
          {producto.categoria_nombre && (
            <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
              {producto.categoria_nombre}
            </span>
          )}
        </div>
        <div className="flex gap-1 ml-2">
          <button
            onClick={() => onEditar(producto)}
            className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onEliminar(producto.id)}
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <p className="text-xl font-semibold text-gray-900">
            ${Number(producto.precio).toLocaleString('es-CO')}
          </p>
          <div className="flex items-center gap-1 mt-1">
            {producto.stock_bajo && (
              <AlertTriangle size={12} className="text-amber-500" />
            )}
            <p className={`text-xs ${producto.stock_bajo ? 'text-amber-600' : 'text-gray-400'}`}>
              Stock: {producto.stock} unidades
            </p>
          </div>
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full border ${
          producto.activo
            ? 'bg-green-50 text-green-700 border-green-200'
            : 'bg-gray-50 text-gray-500 border-gray-200'
        }`}>
          {producto.activo ? 'Activo' : 'Inactivo'}
        </span>
      </div>
    </div>
  )
}
