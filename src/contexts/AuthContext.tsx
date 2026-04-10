import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import api from '../api/axios'
import { User, LoginCredentials, RegisterData } from '../types/api'

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<User>
  register: (formData: RegisterData) => Promise<User>
  logout: () => Promise<void>
  isAdmin: () => boolean
  isPremium: () => boolean
  isNormalOrAbove: () => boolean
  isTrial: () => boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    if (token) {
      api.get<User>('/auth/me/')
        .then(({ data }) => setUser(data))
        .catch(() => {
          localStorage.clear()
          setUser(null)
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email: string, password: string): Promise<User> => {
    const { data } = await api.post<{ user: User; tokens: { access: string; refresh: string } }>(
      '/auth/login/',
      { email, password } as LoginCredentials
    )
    localStorage.setItem('access_token', data.tokens.access)
    localStorage.setItem('refresh_token', data.tokens.refresh)
    setUser(data.user)
    return data.user
  }

  const register = async (formData: RegisterData): Promise<User> => {
    const { data } = await api.post<{ user: User; tokens: { access: string; refresh: string } }>(
      '/auth/register/',
      formData
    )
    localStorage.setItem('access_token', data.tokens.access)
    localStorage.setItem('refresh_token', data.tokens.refresh)
    setUser(data.user)
    return data.user
  }

  const logout = async (): Promise<void> => {
    try {
      const refresh = localStorage.getItem('refresh_token')
      await api.post('/auth/logout/', { refresh })
    } finally {
      localStorage.clear()
      setUser(null)
    }
  }

  const isAdmin = (): boolean => user?.role === 'admin'
  const isPremium = (): boolean => user?.plan === 'premium'
  const isNormalOrAbove = (): boolean => user?.plan === 'normal' || user?.plan === 'premium'
  const isTrial = (): boolean => user?.plan === 'trial'

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      register,
      logout,
      isAdmin,
      isPremium,
      isNormalOrAbove,
      isTrial,
    }}>
      {!loading && children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }
  return context
}
