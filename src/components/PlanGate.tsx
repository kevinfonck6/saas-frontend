import { ReactNode } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { PlanType } from '../types/api'
import { planHasAccess } from '../constants/plans'

interface PlanGateProps {
  requiredPlan: PlanType
  children: ReactNode
  fallback?: ReactNode
}

export default function PlanGate({ requiredPlan, children, fallback }: PlanGateProps) {
  const { user } = useAuth()

  if (!user) return null

  const hasAccess = planHasAccess(user.plan, requiredPlan)

  if (hasAccess) return <>{children}</>

  if (fallback) return <>{fallback}</>

  return (
    <div className="relative">
      <div className="opacity-40 pointer-events-none select-none">
        {children}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6 text-center max-w-sm">
          <div className="text-2xl mb-2">🔒</div>
          <h3 className="font-semibold text-gray-800 mb-1">
            Función {requiredPlan === 'premium' ? 'Premium' : 'Normal'}
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Actualiza tu plan para acceder a esta funcionalidad.
          </p>
          <button className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
            Ver planes
          </button>
        </div>
      </div>
    </div>
  )
}