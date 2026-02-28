export interface CurrencyType {
  id: string
  code: string
  name: string
  currency_type: 'FIAT' | 'CRYPTO'
  precision: number
}

export interface WalletType {
  id: string
  balance: string
  currency: CurrencyType
}