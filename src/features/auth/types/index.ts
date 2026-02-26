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
  status: string
  created_at: string
}