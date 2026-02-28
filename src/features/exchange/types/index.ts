import type { WalletType } from "@/features/dashboard/types"
import type { ExchangeStatus } from "@/features/exchange/constants"


export interface ExchangePreviewResponse {
  id: string
  amount_from: string
  amount_to: string
  rate: string
  status: string
  created_at: string
  from_wallet: WalletType
  to_wallet: WalletType
}

export interface ExchangeConfirmResponse {
  id: string
  status: string
}

export interface ExchangeRejectResponse {
  id: string
  status: string
}


export interface CurrencyExchangeType {
  id: string
  amount_from: string
  amount_to: string
  rate: string
  status: ExchangeStatus
  created_at: string
  updated_at: string
  from_wallet: WalletType
  to_wallet: WalletType
}


