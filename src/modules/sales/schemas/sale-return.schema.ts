import { z } from 'zod'

export const saleReturnLineSchema = z.object({
  productId: z.string(),
  productName: z.string(),
  maxQuantity: z.number(),
  quantity: z.number().min(0, 'La cantidad no puede ser negativa.'),
})

export const saleReturnSchema = z
  .object({
    saleId: z.string().min(1),
    lines: z.array(saleReturnLineSchema),
    reason: z.string().min(1, 'Selecciona un motivo.'),
    notes: z.string().max(500).nullable(),
  })
  .refine((values) => values.lines.some((line) => line.quantity > 0), {
    message: 'Indica la cantidad a devolver de al menos un producto.',
    path: ['lines'],
  })
  .refine((values) => values.lines.every((line) => line.quantity <= line.maxQuantity), {
    message: 'La cantidad a devolver no puede superar la cantidad vendida.',
    path: ['lines'],
  })

export type TSaleReturnLineValues = z.infer<typeof saleReturnLineSchema>
export type TSaleReturnFormValues = z.infer<typeof saleReturnSchema>

export const SALE_RETURN_REASON_OPTIONS = [
  { value: 'producto-danado', label: 'Producto dañado' },
  { value: 'producto-incorrecto', label: 'Producto incorrecto' },
  { value: 'cliente-insatisfecho', label: 'Cliente insatisfecho' },
  { value: 'error-facturacion', label: 'Error de facturación' },
  { value: 'otro', label: 'Otro' },
]
