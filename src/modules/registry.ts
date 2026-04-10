import {
  LayoutDashboard,
  Package,
  Users,
  ShoppingCart,
  BarChart2,
  UtensilsCrossed,
  Car,
  Calendar,
  LucideIcon,
} from 'lucide-react'
import { PlanType, BusinessType } from '../types/api'

export interface Module {
  id: string
  label: string
  icon: LucideIcon
  path: string
  businessTypes: BusinessType[]
  requiredPlan: PlanType
  order: number
}

export const MODULE_REGISTRY: Module[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    path: '/dashboard',
    businessTypes: ['all'],
    requiredPlan: 'trial',
    order: 0,
  },
  {
    id: 'inventario',
    label: 'Inventario',
    icon: Package,
    path: '/inventario',
    businessTypes: ['all'],
    requiredPlan: 'trial',
    order: 1,
  },
  {
    id: 'clientes',
    label: 'Clientes',
    icon: Users,
    path: '/clientes',
    businessTypes: ['all'],
    requiredPlan: 'trial',
    order: 2,
  },
  {
    id: 'ventas',
    label: 'Ventas',
    icon: ShoppingCart,
    path: '/ventas',
    businessTypes: ['all'],
    requiredPlan: 'trial',
    order: 3,
  },
  {
    id: 'reportes',
    label: 'Reportes',
    icon: BarChart2,
    path: '/reportes',
    businessTypes: ['all'],
    requiredPlan: 'normal',
    order: 4,
  },
  {
    id: 'mesas',
    label: 'Mesas',
    icon: UtensilsCrossed,
    path: '/mesas',
    businessTypes: ['restaurante'],
    requiredPlan: 'trial',
    order: 5,
  },
  {
    id: 'parqueadero',
    label: 'Celdas',
    icon: Car,
    path: '/celdas',
    businessTypes: ['parqueadero'],
    requiredPlan: 'trial',
    order: 5,
  },
  {
    id: 'agenda',
    label: 'Agenda',
    icon: Calendar,
    path: '/agenda',
    businessTypes: ['consultorio'],
    requiredPlan: 'trial',
    order: 5,
  },
]
