import {
  createContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react'

import { meService } from '../services/authService'
import type { AuthUser } from '../types'
import { LoadingScreen } from '@/components/ui'

interface AuthContextType {
  user: AuthUser | null
  token: string | null
  loading: boolean
  isAuthenticated: boolean
  login: (token: string) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface Props {
  children: ReactNode
}

export function AuthProvider({ children }: Props) {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem('token')
  )

  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  const isAuthenticated = !!user

  // Validar token al iniciar app
  useEffect(() => {
    const initializeAuth = async () => {
      if (!token) {
        setLoading(false)
        return
      }

      try {
        const response = await meService()
        setUser(response.data ?? null)
      } catch {
        localStorage.removeItem('token')
        setToken(null)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    initializeAuth()
  }, [])

  const login = async (newToken: string) => {
    localStorage.setItem('token', newToken)
    setToken(newToken)

    try {
      const response = await meService()
      setUser(response.data ?? null)
    } catch {
      logout()
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
  }

  /* if (loading) return <LoadingScreen /> */

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {loading && <LoadingScreen />}
      {children}
    </AuthContext.Provider>
  )
}