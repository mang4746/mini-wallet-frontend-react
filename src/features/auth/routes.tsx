// src/features/auth/routes.tsx
import { type RouteObject } from 'react-router-dom'
import { GuestLayout } from '../../components'
import { LoginPage, RegisterPage } from './pages'


const authRoutes: RouteObject[] = [
  {
    element: <GuestLayout />,  // Layout padre
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
    ],
  },
]

export default authRoutes