export type PlanType = 'trial' | 'normal' | 'premium'
export type BusinessType = 'all' | 'general' | 'restaurante' | 'parqueadero' | 'consultorio'

export interface User {
  id: number
  email: string
  first_name: string
  last_name: string
  role: string
  plan: PlanType
  tenant_name?: string
  tenant_slug?: string
  business_type?: BusinessType
  plan_expires_at?: string
}

export interface Producto {
  id: number
  nombre: string
  descripcion: string
  categoria: number | null
  categoria_nombre?: string
  precio: number
  stock: number
  stock_minimo: number
  codigo: string
  activo: boolean
  stock_bajo?: boolean
}

export interface Categoria {
  id: number
  nombre: string
}

export interface Cliente {
  id: number
  tipo: 'persona' | 'empresa'
  tipo_display: string
  nombre: string
  identificacion: string
  email: string
  telefono: string
  direccion: string
  notas: string
  activo: boolean
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  company_name: string
  email: string
  password: string
  first_name: string
  last_name: string
}

export interface AuthResponse {
  user: User
  tokens: {
    access: string
    refresh: string
  }
}
