import api from '@/lib/api'
import type { ApiResponse } from '@/types/api'
import type { LoginFormData } from '../schemas'

interface LoginData {
  token: string
}

export async function loginService(
  data: LoginFormData
): Promise<ApiResponse<LoginData>> {
  const response = await api.post<ApiResponse<LoginData>>(
    '/auth/login',
    {
      user: data.user,
      password: data.password
    }
  )

  return response.data
}