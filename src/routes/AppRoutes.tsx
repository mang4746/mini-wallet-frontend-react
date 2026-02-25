import { Navigate, useRoutes } from 'react-router-dom'
import { useAuth } from '../features/auth/context/AuthContext'
import authRoutes from '../features/auth/routes'
// import dashboardRoutes from '../features/dashboard/routes'

export default function AppRoutes() {
  const { user } = useAuth()

  const element = useRoutes([
    ...authRoutes,
    // ...dashboardRoutes.map(route => ({
    //   ...route,
    //   element: user ? route.element : <Navigate to="/login" />,
    // })),
    { path: '*', element: <Navigate to={user ? '/dashboard' : '/login'} /> },
  ])

  return element
}