import { useAuth } from '../contexts/AuthContext'
import { PLAN_LABELS } from '../constants/plans'

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">
          Bienvenido, {user?.first_name}
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {user?.tenant_name} · Plan {PLAN_LABELS[user?.plan ?? 'trial']}
          {user?.plan === 'trial' && user?.plan_expires_at && (
            <span className="text-amber-600 ml-2">
              · Trial expira el{' '}
              {new Date(user.plan_expires_at).toLocaleDateString('es-CO')}
            </span>
          )}
        </p>
      </div>

      {/* Cards de resumen */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500 mb-1">Productos</p>
          <p className="text-2xl font-semibold text-gray-900">0</p>
          <p className="text-xs text-gray-400 mt-1">Módulo próximamente</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500 mb-1">Clientes</p>
          <p className="text-2xl font-semibold text-gray-900">0</p>
          <p className="text-xs text-gray-400 mt-1">Módulo próximamente</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500 mb-1">Ventas del mes</p>
          <p className="text-2xl font-semibold text-gray-900">0</p>
          <p className="text-xs text-gray-400 mt-1">Módulo próximamente</p>
        </div>
      </div>

      {/* Banner trial */}
      {user?.plan === 'trial' && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 flex items-center justify-between">
          <div>
            <p className="font-medium text-amber-800">Estás en el plan Trial</p>
            <p className="text-sm text-amber-600 mt-0.5">
              Actualiza para desbloquear todas las funcionalidades.
            </p>
          </div>
          <button className="bg-amber-500 text-white text-sm px-4 py-2 rounded-lg hover:bg-amber-600 transition-colors whitespace-nowrap">
            Ver planes
          </button>
        </div>
      )}
    </div>
  )
}
