import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

interface RefreshResponse {
  access: string
}

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as InternalAxiosRequestConfig & { _retry?: boolean }
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true
      try {
        const refresh = localStorage.getItem('refresh_token')
        const { data } = await axios.post<RefreshResponse>(
          `${import.meta.env.VITE_API_URL}/auth/refresh/`,
          { refresh }
        )
        localStorage.setItem('access_token', data.access)
        original.headers.Authorization = `Bearer ${data.access}`
        return api(original)
      } catch {
        localStorage.clear()
        if (window.location.pathname !== '/login') {
          window.location.replace('/login')
        }
      }
    }

    if (error.response?.status === 403) {
      const data = error.response.data as { upgrade_required?: boolean } | undefined
      if (data?.upgrade_required) {
        window.dispatchEvent(
          new CustomEvent('plan-limit-reached', { detail: data })
        )
      }
    }

    return Promise.reject(error)
  }
)

export default api
