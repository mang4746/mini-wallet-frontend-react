import { Navigate, useRoutes } from 'react-router-dom'
import authRoutes from '../features/auth/routes'
import dashboardRoutes from '../features/dashboard/routes'
import { useAuth } from '@/features/auth/hooks/useAuth'

export default function AppRoutes() {
  const { isAuthenticated, loading } = useAuth()



  const element = useRoutes([
    ...authRoutes,
    ...dashboardRoutes.map(route => ({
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