import { z } from 'zod'

import { EAdjustmentType } from '@/modules/inventory/types/inventory.types'

/** Matches the real backend contract (`AdjustIncreaseCommand`/`AdjustDecreaseCommand`) — no lot
 * selection: increasing always creates a brand-new lot (`AdjustIncreaseHandler`), decreasing always
 * consumes FIFO automatically (`AdjustDecreaseHandler`), neither accepts an existing lot id. */
export const adjustmentSchema = z.object({
  productId: z.string().min(1, 'Selecciona un producto.'),
  warehouseId: z.string().min(1, 'Selecciona una bodega.'),
  type: z.enum(EAdjustmentType),
  quantity: z.number().min(1, 'La cantidad debe ser mayor a 0.'),
  // Only meaningful (and sent) for "increase" — a new lot needs a unit cost to value the stock.
  unitCost: z.number().min(0, 'El costo no puede ser negativo.'),
  reason: z.string().min(1, 'Selecciona un motivo.'),
})

export type TAdjustmentFormValues = z.infer<typeof adjustmentSchema>

export const ADJUSTMENT_FORM_DEFAULT_VALUES: TAdjustmentFormValues = {
  productId: '',
  warehouseId: '',
  type: EAdjustmentType.INCREASE,
  quantity: 1,
  unitCost: 0,
  reason: '',
}

export const ADJUSTMENT_REASON_OPTIONS = [
  { value: 'conteo-fisico', label: 'Conteo físico' },
  { value: 'producto-danado', label: 'Producto dañado' },
  { value: 'producto-vencido', label: 'Producto vencido' },
  { value: 'error-registro', label: 'Error de registro' },
  { value: 'perdida', label: 'Pérdida o hurto' },
  { value: 'otro', label: 'Otro' },
]

export const ADJUSTMENT_REASON_LABEL: Record<string, string> = Object.fromEntries(
  ADJUSTMENT_REASON_OPTIONS.map((option) => [option.value, option.label]),
)
