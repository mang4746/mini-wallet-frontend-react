// src/features/auth/routes.tsx
import { type RouteObject } from 'react-router-dom'
import { AppLayout } from '../../components'
import { DashboardPage } from './pages'

const dashboardRoutes: RouteObject[] = [
  {
    element: <AppLayout />,  // Layout padre
    children: [
      { path: '/dashboard', element: <DashboardPage /> },
    ],
  },
]

export default dashboardRoutes