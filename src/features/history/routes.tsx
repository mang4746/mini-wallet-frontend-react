// src/features/auth/routes.tsx
import { type RouteObject } from 'react-router-dom'
import { AppLayout } from '@/components'
import { HistoryPage } from './page'

const historyRoutes: RouteObject[] = [
  {
    element: <AppLayout />,  // Layout padre
    children: [
      { path: '/history', element: <HistoryPage /> },
    ],
  },
]

export default historyRoutes