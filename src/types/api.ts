export interface PaginationType {
  current_page: number
  total_pages: number
  total_count: number
  per_page: number
}

export interface ApiResponse<T, M = undefined> {
  success: boolean
  code?: number
  message?: string
  data?: T
  errors?: unknown
  meta?: M
}