import { Navigate, useRoutes } from 'react-router-dom'
import authRoutes from '../features/auth/routes'
import dashboardRoutes from '../features/dashboard/routes'
import { useAuth } from '@/features/auth/hooks/useAuth'
import exchangeRoutes from '@/features/exchange/routes'
import historyRoutes from '@/features/history/routes'
import profileRoutes from '@/features/profile/routes'

export default function AppRoutes() {
  const { isAuthenticated, loading } = useAuth()

  const element = useRoutes([

    // Rutas Auth
    ...authRoutes,

    // Rutas Dashboard
    ...dashboardRoutes.map(route => ({
      ...route,
      element: isAuthenticated
        ? route.element
        : <Navigate to="/login" replace />,
    })),

    // Rutas Exchange
    ...exchangeRoutes.map(route => ({
      ...route,
      element: isAuthenticated
        ? route.element
        : <Navigate to="/login" replace />,
    })),

    // Rutas History
    ...historyRoutes.map(route => ({
      ...route,
      element: isAuthenticated
        ? route.element
        : <Navigate to="/login" replace />,
    })),

    // Rutas Perfil 
    ...profileRoutes.map(route => ({
      ...route,
      element: isAuthenticated
        ? route.element
        : <Navigate to="/login" replace />,
    })),

    {
      path: '*',
      element: (
        <Navigate
          to={isAuthenticated ? '/dashboard' : '/login'}
          replace
        />
      ),
    },
  ])

  if (loading) return null

  return element
}