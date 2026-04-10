import { PlanType } from '../types/api'

export const PLAN_LABELS: Record<PlanType, string> = {
  trial: 'Trial',
  normal: 'Normal',
  premium: 'Premium',
}

export const PLAN_COLORS: Record<PlanType, string> = {
  trial: 'bg-amber-100 text-amber-800 border-amber-200',
  normal: 'bg-blue-100 text-blue-800 border-blue-200',
  premium: 'bg-purple-100 text-purple-800 border-purple-200',
}

export const PLAN_ORDER: Record<PlanType, number> = {
  trial: 0,
  normal: 1,
  premium: 2,
}

export const planHasAccess = (userPlan: PlanType, requiredPlan: PlanType): boolean => {
  return PLAN_ORDER[userPlan] >= PLAN_ORDER[requiredPlan]
}
