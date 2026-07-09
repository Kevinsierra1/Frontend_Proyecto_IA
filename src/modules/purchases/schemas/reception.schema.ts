import { z } from 'zod'

export const receptionLineSchema = z.object({
  productId: z.string(),
  productName: z.string(),
  expectedQty: z.number(),
  receivedQty: z.number().min(0, 'La cantidad no puede ser negativa.'),
  lotCode: z.string().nullable(),
  expirationDate: z.date().nullable(),
  notes: z.string().max(300).nullable(),
})

export const receptionSchema = z.object({
  orderId: z.string().min(1, 'Selecciona una orden aprobada.'),
  lines: z.array(receptionLineSchema).min(1, 'La orden no tiene productos pendientes.'),
})

export type TReceptionLineValues = z.infer<typeof receptionLineSchema>
export type TReceptionFormValues = z.infer<typeof receptionSchema>
