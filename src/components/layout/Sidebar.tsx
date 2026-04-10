import { NavLink } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useModules } from '../../hooks/useModules'
import { PLAN_LABELS, PLAN_COLORS } from '../../constants/plans'
import { LogOut, Settings } from 'lucide-react'

export default function Sidebar() {
  const { user, logout } = useAuth()
  const { modules } = useModules()

  const handleLogout = async () => {
    await logout()
  }

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 flex flex-col">
      {/* Header empresa */}
      <div className="px-5 py-5 border-b border-gray-100">
        <p className="font-semibold text-gray-900 truncate">{user?.tenant_name}</p>
        <span className={`inline-block text-xs px-2 py-0.5 rounded-full border font-medium mt-1 ${PLAN_COLORS[user?.plan ?? 'trial']}`}>
          {PLAN_LABELS[user?.plan ?? 'trial']}
        </span>
      </div>

      {/* Navegación */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {modules.map((mod) => {
          const Icon = mod.icon
          return (
            <NavLink
              key={mod.id}
              to={mod.path}
              className={({ isActive }: { isActive: boolean }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <Icon size={18} />
              {mod.label}
            </NavLink>
          )
        })}
      </nav>

      {/* Footer usuario */}
      <div className="px-3 py-4 border-t border-gray-100 space-y-0.5">
        <NavLink
          to="/configuracion"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
        >
          <Settings size={18} />
          Configuración
        </NavLink>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <LogOut size={18} />
          Cerrar sesión
        </button>
      </div>
    </aside>
  )
}
