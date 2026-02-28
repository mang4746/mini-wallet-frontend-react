import type { UserStatus } from "@/features/profile/constants"

export interface AuthResponse {
  token: string
}

export interface AuthUser {
  id: number
  email: string
  username: string
  first_name: string
  last_name: string
  birth_date: string
  status: UserStatus
  created_at: string
}