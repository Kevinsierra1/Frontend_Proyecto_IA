import { z } from 'zod'

import { EPaymentMethod } from '@/modules/sales/types/sale.types'

export const paymentSplitSchema = z.object({
  id: z.string(),
  method: z.enum(EPaymentMethod),
  amount: z.number().min(0.01, 'El monto debe ser mayor a 0.'),
  reference: z.string().nullable(),
})

export const checkoutSchema = z.object({
  customerId: z.string().nullable(),
  payments: z.array(paymentSplitSchema).min(1, 'Agrega al menos un método de pago.'),
  notes: z.string().max(300).nullable(),
})

export type TPaymentSplitValues = z.infer<typeof paymentSplitSchema>
export type TCheckoutFormValues = z.infer<typeof checkoutSchema>

export function createEmptyPayment(method: EPaymentMethod, amount: number): TPaymentSplitValues {
  return { id: crypto.randomUUID(), method, amount, reference: null }
}
