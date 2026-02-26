import api from '@/lib/api'
import type { ApiResponse } from '@/types/api'
import type { LoginFormData, RegisterFormData } from '../schemas'
import type { AuthResponse, AuthUser } from '../types'


export async function loginService(
  data: LoginFormData
): Promise<ApiResponse<AuthResponse>> {
  const response = await api.post<ApiResponse<AuthResponse>>(
    '/auth/login',
    {
      user: data.user,
      password: data.password
    }
  )

  return response.data
}

export async function registerService(
  data: RegisterFormData
): Promise<ApiResponse<AuthResponse>> {
  const response = await api.post<ApiResponse<AuthResponse>>(
    '/auth/register',
    {
      email: data.email,
      password: data.password,
      password_confirmation: data.passwordConfirmation,
      first_name: data.firstName,
      last_name: data.lastName,
      birth_date: data.birthDate
    }
  )

  return response.data
}

export async function meService(): Promise<ApiResponse<AuthUser>> {
  const response = await api.get<ApiResponse<AuthUser>>('/auth/me')
  return response.data
}