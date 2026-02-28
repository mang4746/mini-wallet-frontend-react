import api from '@/lib/api'
import type { ApiResponse, PaginationType } from '@/types/api'
import type {
  ExchangeConfirmResponse,
  ExchangeRejectResponse,
  CurrencyExchangeType,
} from '../types'
import type { ExchangeFormData } from '../schemas'

/* Crea un exchange (preview) */
export async function createExchangeService(
  data: ExchangeFormData
): Promise<ApiResponse<CurrencyExchangeType>> {

  const response = await api.post<ApiResponse<CurrencyExchangeType>>(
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


/* Cancela un exchange */
export async function rejectExchangeService(
  exchangeId: string
): Promise<ApiResponse<ExchangeRejectResponse>> {

  const response = await api.patch<ApiResponse<ExchangeRejectResponse>>(
    `/exchange/exchanges/${exchangeId}/reject`
  )

  return response.data
}

/* Lista exchanges con paginación y filtro */
export async function listExchangesService(params: {
  page?: number
  per_page?: number
  status?: string
}): Promise<ApiResponse<CurrencyExchangeType[], { pagination: PaginationType }>> {

  const response = await api.get<ApiResponse<CurrencyExchangeType[], { pagination: PaginationType }>>(
    '/exchange/exchanges',
    {
      params
    }
  )

  return response.data
}