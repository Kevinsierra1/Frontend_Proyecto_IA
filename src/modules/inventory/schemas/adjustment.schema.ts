import { z } from 'zod'

import { EAdjustmentType } from '@/modules/inventory/types/inventory.types'

export const adjustmentSchema = z.object({
  productId: z.string().min(1, 'Selecciona un producto.'),
  lotId: z.string().nullable(),
  type: z.enum(EAdjustmentType),
  quantity: z.number().min(1, 'La cantidad debe ser mayor a 0.'),
  reason: z.string().min(1, 'Selecciona un motivo.'),
  notes: z.string().max(500).nullable(),
})

export type TAdjustmentFormValues = z.infer<typeof adjustmentSchema>

export const ADJUSTMENT_FORM_DEFAULT_VALUES: TAdjustmentFormValues = {
  productId: '',
  lotId: null,
  type: EAdjustmentType.INCREASE,
  quantity: 1,
  reason: '',
  notes: null,
}

export const ADJUSTMENT_REASON_OPTIONS = [
  { value: 'conteo-fisico', label: 'Conteo físico' },
  { value: 'producto-danado', label: 'Producto dañado' },
  { value: 'producto-vencido', label: 'Producto vencido' },
  { value: 'error-registro', label: 'Error de registro' },
  { value: 'perdida', label: 'Pérdida o hurto' },
  { value: 'otro', label: 'Otro' },
]
