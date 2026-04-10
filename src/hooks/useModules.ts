import { useMemo } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { MODULE_REGISTRY } from '../modules/registry'
import { PLAN_ORDER } from '../constants/plans'
import { PlanType } from '../types/api'
import { Module } from '../modules/registry'

export function useModules() {
  const { user } = useAuth()

  const modules = useMemo<Module[]>(() => {
    if (!user) return []

    const businessType = user.tenant_slug ? user.business_type || 'general' : 'general'
    const userPlanOrder = PLAN_ORDER[user.plan as PlanType] ?? 0

    return MODULE_REGISTRY
      .filter((mod) => {
        const typeMatch =
          mod.businessTypes.includes('all' as const) ||
          mod.businessTypes.includes(businessType as 'all' | 'general' | 'restaurante' | 'parqueadero' | 'consultorio')

        const planMatch = PLAN_ORDER[mod.requiredPlan] <= userPlanOrder

        return typeMatch && planMatch
      })
      .sort((a, b) => a.order - b.order)
  }, [user])

  const hasModule = (moduleId: string): boolean => modules.some((m) => m.id === moduleId)

  return { modules, hasModule }
}
