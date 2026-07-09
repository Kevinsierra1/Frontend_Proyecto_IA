import { z } from 'zod'

export const returnSchema = z.object({
  orderId: z.string().min(1, 'Selecciona una orden relacionada.'),
  productId: z.string().min(1, 'Selecciona un producto.'),
  quantity: z.number().min(1, 'La cantidad debe ser mayor a 0.'),
  reason: z.string().min(1, 'Selecciona un motivo.'),
  notes: z.string().max(500).nullable(),
})

export type TReturnFormValues = z.infer<typeof returnSchema>

export const RETURN_FORM_DEFAULT_VALUES: TReturnFormValues = {
  orderId: '',
  productId: '',
  quantity: 1,
  reason: '',
  notes: null,
}

export const RETURN_REASON_OPTIONS = [
  { value: 'producto-danado', label: 'Producto dañado' },
  { value: 'producto-incorrecto', label: 'Producto incorrecto' },
  { value: 'cantidad-incorrecta', label: 'Cantidad incorrecta' },
  { value: 'producto-vencido', label: 'Producto vencido' },
  { value: 'calidad-deficiente', label: 'Calidad deficiente' },
  { value: 'otro', label: 'Otro' },
]
