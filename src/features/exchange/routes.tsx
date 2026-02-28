// src/features/auth/routes.tsx
import { type RouteObject } from 'react-router-dom'
import { ExchangePage } from './pages'
import { AppLayout } from '@/components'

const exchangeRoutes: RouteObject[] = [
  {
    element: <AppLayout />,  // Layout padre
    children: [
      { path: '/exchange', element: <ExchangePage /> },
    ],
  },
]

export default exchangeRoutes