import { api } from '@/lib'
import type { LoginFormData } from '../schemas'

interface LoginResponse {
  access_token: string
  user: {
    id: string
    email: string
  }
}

export async function loginService(
  data: LoginFormData
): Promise<LoginResponse> {
  const response = await api.post('/auth/login', {
    user: data.user,
    password: data.password
  })

  return response.data
}