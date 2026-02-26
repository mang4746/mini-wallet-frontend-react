export interface CurrencyType {
  id: number
  code: string
  name: string
  currency_type: 'FIAT' | 'CRYPTO'
}

export interface WalletType {
  id: number
  balance: string
  currency: CurrencyType
}