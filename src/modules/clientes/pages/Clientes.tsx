import { useState, useEffect } from 'react'
import { Plus, Search, Users } from 'lucide-react'
import api from '../../../api/axios'
import ClienteForm from '../components/ClienteForm'
import ClienteCard from '../components/ClienteCard'
import { Cliente } from '../../../types/api'

export default function Clientes() {
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [loading, setLoading] = useState(true)
  const [busqueda, setBusqueda] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [clienteEditar, setClienteEditar] = useState<Cliente | null>(null)
  const [error, setError] = useState('')

  const cargarClientes = async () => {
    try {
      setLoading(true)
      const res = await api.get<{ results: Cliente[] }>('/clientes/')
      setClientes(res.data.results || [])
    } catch {
      setError('Error al cargar los clientes.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { cargarClientes() }, [])

  const handleGuardar = async (data: Record<string, unknown>) => {
    try {
      if (clienteEditar) {
        await api.put(`/clientes/${clienteEditar.id}/`, data)
      } else {
        await api.post('/clientes/', data)
      }
      setShowForm(false)
      setClienteEditar(null)
      cargarClientes()
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { error?: string } } }
      setError(axiosErr.response?.data?.error || 'Error al guardar.')
    }
  }

  const handleEliminar = async (id: number) => {
    if (!confirm('¿Eliminar este cliente?')) return
    try {
      await api.delete(`/clientes/${id}/`)
      cargarClientes()
    } catch {
      setError('Error al eliminar.')
    }
  }

  const clientesFiltrados = clientes.filter((c) =>
    c.nombre.toLowerCase().includes(busqueda.toLowerCase())
  )

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Clientes</h1>
          <p className="text-sm text-gray-500 mt-0.5">{clientes.length} cliente{clientes.length !== 1 ? 's' : ''}</p>
        </div>
        <button
          onClick={() => { setClienteEditar(null); setShowForm(true) }}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          <Plus size={16} />
          Nuevo cliente
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3 mb-4">
          {error}
          <button onClick={() => setError('')} className="ml-2 underline">cerrar</button>
        </div>
      )}

      <div className="relative max-w-sm mb-6">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar clientes..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Cargando...</div>
      ) : clientesFiltrados.length === 0 ? (
        <div className="text-center py-12">
          <Users size={40} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500">No hay clientes registrados</p>
          <button onClick={() => setShowForm(true)} className="mt-3 text-indigo-600 text-sm hover:underline">
            Agregar el primero
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {clientesFiltrados.map((cliente) => (
            <ClienteCard
              key={cliente.id}
              cliente={cliente}
              onEditar={(c) => { setClienteEditar(c); setShowForm(true) }}
              onEliminar={handleEliminar}
            />
          ))}
        </div>
      )}

      {showForm && (
        <ClienteForm
          cliente={clienteEditar}
          onGuardar={handleGuardar}
          onCerrar={() => { setShowForm(false); setClienteEditar(null) }}
        />
      )}
    </div>
  )
}
