import { useState, useEffect } from 'react'
import { Plus, Search, Package } from 'lucide-react'
import api from '../../../api/axios'
import ProductoForm from '../components/ProductoForm'
import ProductoCard from '../components/ProductoCard'
import { Producto, Categoria } from '../../../types/api'

export default function Inventario() {
  const [productos, setProductos] = useState<Producto[]>([])
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [loading, setLoading] = useState(true)
  const [busqueda, setBusqueda] = useState('')
  const [categoriaFiltro, setCategoriaFiltro] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [productoEditar, setProductoEditar] = useState<Producto | null>(null)
  const [error, setError] = useState('')

  const cargarDatos = async () => {
    try {
      setLoading(true)
      const [prodRes, catRes] = await Promise.all([
        api.get<{ results: Producto[] }>('/inventario/productos/'),
        api.get<Categoria[]>('/inventario/categorias/'),
      ])
      setProductos(prodRes.data.results || [])
      setCategorias(catRes.data)
    } catch {
      setError('Error al cargar los datos.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    cargarDatos()
  }, [])

  const handleGuardar = async (data: Record<string, unknown>) => {
    try {
      if (productoEditar) {
        await api.put(`/inventario/productos/${productoEditar.id}/`, data)
      } else {
        await api.post('/inventario/productos/', data)
      }
      setShowForm(false)
      setProductoEditar(null)
      cargarDatos()
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { error?: string } } }
      const msg = axiosErr.response?.data?.error || 'Error al guardar el producto.'
      setError(msg)
    }
  }

  const handleEditar = (producto: Producto) => {
    setProductoEditar(producto)
    setShowForm(true)
  }

  const handleEliminar = async (id: number) => {
    if (!confirm('¿Eliminar este producto?')) return
    try {
      await api.delete(`/inventario/productos/${id}/`)
      cargarDatos()
    } catch {
      setError('Error al eliminar el producto.')
    }
  }

  const productosFiltrados = productos.filter((p) => {
    const matchBusqueda = p.nombre.toLowerCase().includes(busqueda.toLowerCase())
    const matchCategoria = categoriaFiltro ? p.categoria_nombre === categoriaFiltro : true
    return matchBusqueda && matchCategoria
  })

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Inventario</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {productos.length} producto{productos.length !== 1 ? 's' : ''} registrado{productos.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={() => { setProductoEditar(null); setShowForm(true) }}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          <Plus size={16} />
          Nuevo producto
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3 mb-4">
          {error}
          <button onClick={() => setError('')} className="ml-2 underline">cerrar</button>
        </div>
      )}

      {/* Filtros */}
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar productos..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <select
          value={categoriaFiltro}
          onChange={(e) => setCategoriaFiltro(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">Todas las categorías</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.nombre}>{c.nombre}</option>
          ))}
        </select>
      </div>

      {/* Lista */}
      {loading ? (
        <div className="text-center py-12 text-gray-400">Cargando...</div>
      ) : productosFiltrados.length === 0 ? (
        <div className="text-center py-12">
          <Package size={40} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500">No hay productos registrados</p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-3 text-indigo-600 text-sm hover:underline"
          >
            Agregar el primero
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {productosFiltrados.map((producto) => (
            <ProductoCard
              key={producto.id}
              producto={producto}
              onEditar={handleEditar}
              onEliminar={handleEliminar}
            />
          ))}
        </div>
      )}

      {/* Modal form */}
      {showForm && (
        <ProductoForm
          producto={productoEditar}
          categorias={categorias}
          onGuardar={handleGuardar}
          onCerrar={() => { setShowForm(false); setProductoEditar(null) }}
        />
      )}
    </div>
  )
}
