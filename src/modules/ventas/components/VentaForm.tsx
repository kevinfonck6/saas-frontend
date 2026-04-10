import { useState, useEffect } from 'react'
import { X, Plus, Trash2 } from 'lucide-react'
import api from '../../../api/axios'

interface Producto {
  id: number
  nombre: string
  precio: string
  stock: number
}

interface Cliente {
  id: number
  nombre: string
}

interface ItemForm {
  producto: number
  producto_nombre: string
  cantidad: number
  precio_unitario: number
}

type Campo = 'producto' | 'cantidad' | 'precio_unitario'

interface VentaFormProps {
  onGuardar: (data: {
    cliente: number | null
    descuento: number
    notas: string
    items: { producto: number; cantidad: number; precio_unitario: number }[]
  }) => Promise<void>
  onCerrar: () => void
}

export default function VentaForm({ onGuardar, onCerrar }: VentaFormProps) {
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [productos, setProductos] = useState<Producto[]>([])
  const [clienteId, setClienteId] = useState<number | null>(null)
  const [descuento, setDescuento] = useState(0)
  const [notas, setNotas] = useState('')
  const [items, setItems] = useState<ItemForm[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const cargar = async () => {
      const [cliRes, prodRes] = await Promise.all([
        api.get('/clientes/'),
        api.get('/inventario/productos/'),
      ])
      setClientes(cliRes.data.results || [])
      setProductos(prodRes.data.results || [])
    }
    cargar()
  }, [])

  const agregarItem = () => {
    const prod = productos[0]
    if (!prod) return  // TypeScript queda satisfecho aquí

    setItems(prev => [
      ...prev,
      {
        producto: prod.id,
        producto_nombre: prod.nombre,
        cantidad: 1,
        precio_unitario: Number(prod.precio) || 0,
      },
    ])
  }

  const actualizarItem = (
    index: number,
    campo: Campo,
    valor: string | number
  ) => {
    setItems(prev => {
      const nuevos: ItemForm[] = [...prev]

      const itemActual = nuevos[index]
      if (!itemActual) return prev

      if (campo === 'producto') {
        const prod = productos.find(p => p.id === Number(valor))
        if (!prod) return prev

        nuevos[index] = {
          ...itemActual,
          producto: prod.id,
          producto_nombre: prod.nombre,
          precio_unitario: Number(prod.precio) || 0,
        }
      }

      if (campo === 'cantidad') {
        nuevos[index] = {
          ...itemActual,
          cantidad: Number(valor) || 0,
        }
      }

      if (campo === 'precio_unitario') {
        nuevos[index] = {
          ...itemActual,
          precio_unitario: Number(valor) || 0,
        }
      }

      return nuevos
    })
  }

  const eliminarItem = (index: number) => {
    setItems(prev => prev.filter((_, i) => i !== index))
  }

  const subtotal = items.reduce(
    (acc, item) => acc + item.cantidad * item.precio_unitario,
    0
  )

  const total = subtotal - descuento

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (items.length === 0) return

    setLoading(true)

    await onGuardar({
      cliente: clienteId,
      descuento,
      notas,
      items: items.map(i => ({
        producto: i.producto,
        cantidad: i.cantidad,
        precio_unitario: i.precio_unitario,
      })),
    })

    setLoading(false)
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Nueva venta</h2>
          <button
            onClick={onCerrar}
            className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">
          {/* resto igual 👇 */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cliente</label>
              <select
                value={clienteId || ''}
                onChange={e => setClienteId(e.target.value ? Number(e.target.value) : null)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Cliente general</option>
                {clientes.map(c => (
                  <option key={c.id} value={c.id}>{c.nombre}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Descuento</label>
              <input
                type="number"
                value={descuento}
                onChange={e => setDescuento(Number(e.target.value))}
                min="0"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">Productos</label>
              <button
                type="button"
                onClick={agregarItem}
                className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700"
              >
                <Plus size={14} />
                Agregar
              </button>
            </div>

            {items.length === 0 ? (
              <div className="border border-dashed border-gray-300 rounded-lg p-6 text-center">
                <p className="text-sm text-gray-400">No hay productos agregados</p>
                <button type="button" onClick={agregarItem} className="mt-2 text-indigo-600 text-sm hover:underline">
                  Agregar el primero
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {items.map((item, index) => (
                  <div key={index} className="flex gap-2 items-center">
                    <select
                      value={item.producto}
                      onChange={e => actualizarItem(index, 'producto', e.target.value)}
                      className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {productos.map(p => (
                        <option key={p.id} value={p.id}>{p.nombre}</option>
                      ))}
                    </select>
                    <input
                      type="number"
                      value={item.cantidad}
                      onChange={e => actualizarItem(index, 'cantidad', e.target.value)}
                      min="1"
                      className="w-20 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="Cant."
                    />
                    <input
                      type="number"
                      value={item.precio_unitario}
                      onChange={e => actualizarItem(index, 'precio_unitario', e.target.value)}
                      min="0"
                      className="w-28 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="Precio"
                    />
                    <p className="w-24 text-sm text-gray-600 text-right">
                      ${(item.cantidad * item.precio_unitario).toLocaleString('es-CO')}
                    </p>
                    <button
                      type="button"
                      onClick={() => eliminarItem(index)}
                      className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notas</label>
            <textarea
              value={notas}
              onChange={e => setNotas(e.target.value)}
              rows={2}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="border-t border-gray-100 pt-4 space-y-1">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>${subtotal.toLocaleString('es-CO')}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Descuento</span>
              <span>-${descuento.toLocaleString('es-CO')}</span>
            </div>
            <div className="flex justify-between font-semibold text-gray-900">
              <span>Total</span>
              <span>${total.toLocaleString('es-CO')}</span>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onCerrar}
              className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading || items.length === 0}
              className="flex-1 bg-indigo-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Guardando...' : 'Crear venta'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}