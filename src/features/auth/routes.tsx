// src/features/auth/routes.tsx
import { type RouteObject } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import GuestLayout from '../../components/layouts/GuestLayout'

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