import { AppLayout } from '@/components'
import { type RouteObject } from 'react-router-dom'
import { ProfilePage } from './pages'

const profileRoutes: RouteObject[] = [
  {
    element: <AppLayout />,  // Layout padre
    children: [
      { path: '/profile', element: <ProfilePage /> },
    ],
  },
]

export default profileRoutes