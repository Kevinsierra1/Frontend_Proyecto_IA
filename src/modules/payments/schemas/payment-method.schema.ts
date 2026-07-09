import { z } from 'zod'

import { EPaymentMethodType } from '@/modules/payments/types/payment-method.types'

export const paymentMethodSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres.').max(60),
  type: z.enum(EPaymentMethodType),
  enabled: z.boolean(),
  fee: z.number().min(0, 'La comisión no puede ser negativa.').max(100, 'La comisión no puede superar 100%.').nullable(),
})

export type TPaymentMethodFormValues = z.infer<typeof paymentMethodSchema>

export const PAYMENT_METHOD_FORM_DEFAULT_VALUES: TPaymentMethodFormValues = {
  name: '',
  type: EPaymentMethodType.CASH,
  enabled: true,
  fee: null,
}
