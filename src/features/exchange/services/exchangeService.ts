import api from '@/lib/api'
import type { ApiResponse } from '@/types/api'
import type {
  ExchangePreviewResponse,
  ExchangeConfirmResponse,
  ExchangeRejectResponse,
} from '../types'
import type { ExchangeFormData } from '../schemas'

/* Crea un exchange (preview) */
export async function createExchangeService(
  data: ExchangeFormData
): Promise<ApiResponse<ExchangePreviewResponse>> {

  const response = await api.post<ApiResponse<ExchangePreviewResponse>>(
    '/exchange/exchanges',
    {
      exchange: {
        from_wallet_id: data.fromWallet,
        to_wallet_id: data.toWallet,
        amount: data.amount
      }
    }
  )

  return response.data
}


/* Confirma un exchange */
export async function confirmExchangeService(
  exchangeId: string
): Promise<ApiResponse<ExchangeConfirmResponse>> {

  const response = await api.patch<ApiResponse<ExchangeConfirmResponse>>(
    `/exchange/exchanges/${exchangeId}/confirm`
  )

  return response.data
}


/* Rechaza un exchange */
export async function rejectExchangeService(
  exchangeId: string
): Promise<ApiResponse<ExchangeRejectResponse>> {

  const response = await api.patch<ApiResponse<ExchangeRejectResponse>>(
    `/exchange/exchanges/${exchangeId}/reject`
  )

  return response.data
}