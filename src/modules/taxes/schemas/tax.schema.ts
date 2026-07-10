import { z } from 'zod'

import { ETaxType } from '@/modules/taxes/types/tax.types'

export const taxSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres.').max(100),
  taxType: z.enum(ETaxType),
  rate: z.number().min(0, 'La tasa no puede ser negativa.').max(100, 'La tasa no puede superar 100%.'),
})

export type TTaxFormValues = z.infer<typeof taxSchema>

export const TAX_FORM_DEFAULT_VALUES: TTaxFormValues = {
  name: '',
  taxType: ETaxType.VAT,
  rate: 0,
}
