import { z } from 'zod'

export const exchangeSchema = z.object({
  fromWallet: z.string().min(1, 'El origen es obligatorio'),
  toWallet: z.string().min(1, 'El destino es obligatorio'),
  amount: z
    .number()
    .positive('El monto debe ser mayor a 0')
})

export type ExchangeFormData = z.infer<typeof exchangeSchema>