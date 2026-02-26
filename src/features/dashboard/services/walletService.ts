import api from '@/lib/api'
import type { ApiResponse } from '@/types/api'
import type { WalletType } from '../types'

export async function getWalletsService(): Promise<ApiResponse<WalletType[]>> {
  const response = await api.get<ApiResponse<WalletType[]>>('/wallets')
  return response.data
}