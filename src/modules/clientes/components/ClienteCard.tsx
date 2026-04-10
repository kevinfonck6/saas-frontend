import { Cliente } from '../../../types/api'
import { Pencil, Trash2, Mail, Phone } from 'lucide-react'

interface ClienteCardProps {
  cliente: Cliente
  onEditar: (cliente: Cliente) => void
  onEliminar: (id: number) => void
}

export default function ClienteCard({ cliente, onEditar, onEliminar }: ClienteCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-900 truncate">{cliente.nombre}</h3>
          <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
            {cliente.tipo_display}
          </span>
        </div>
        <div className="flex gap-1 ml-2">
          <button
            onClick={() => onEditar(cliente)}
            className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onEliminar(cliente.id)}
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="space-y-1.5">
        {cliente.email && (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Mail size={13} />
            <span className="truncate">{cliente.email}</span>
          </div>
        )}
        {cliente.telefono && (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Phone size={13} />
            <span>{cliente.telefono}</span>
          </div>
        )}
        {cliente.identificacion && (
          <p className="text-xs text-gray-400">ID: {cliente.identificacion}</p>
        )}
      </div>

      <div className="mt-3 flex justify-end">
        <span className={`text-xs px-2 py-0.5 rounded-full border ${
          cliente.activo
            ? 'bg-green-50 text-green-700 border-green-200'
            : 'bg-gray-50 text-gray-500 border-gray-200'
        }`}>
          {cliente.activo ? 'Activo' : 'Inactivo'}
        </span>
      </div>
    </div>
  )
}
