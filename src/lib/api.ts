import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})


/**
 * Request Interceptor
 * Agrega el token automáticamente si existe
 */
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

/**
 * Response Interceptor
 * Maneja errores globales (ej: 401)
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    const token = localStorage.getItem('token')

    // Solo cerrar sesión si el usuario YA estaba autenticado
    if (status === 401 && token) {
      localStorage.removeItem('token')
      // window.location.href = '/login'
      window.location.href = '/login'
    }

    return Promise.reject(error)
  }
)

export default api