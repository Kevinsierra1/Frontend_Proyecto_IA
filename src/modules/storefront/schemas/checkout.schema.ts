import { z } from 'zod'

export const checkoutSchema = z
  .object({
    fulfillmentType: z.enum(['Pickup', 'Delivery']),
    deliveryRecipientName: z.string().optional(),
    deliveryPhone: z.string().optional(),
    deliveryAddress: z.string().optional(),
    preferredPaymentMethod: z.string().min(1, 'Selecciona un método de pago.'),
  })
  .refine((values) => values.fulfillmentType !== 'Delivery' || Boolean(values.deliveryRecipientName?.trim()), {
    message: 'Indica quién recibe el pedido.',
    path: ['deliveryRecipientName'],
  })
  .refine((values) => values.fulfillmentType !== 'Delivery' || Boolean(values.deliveryPhone?.trim()), {
    message: 'Indica un teléfono de contacto.',
    path: ['deliveryPhone'],
  })
  .refine((values) => values.fulfillmentType !== 'Delivery' || Boolean(values.deliveryAddress?.trim()), {
    message: 'Indica la dirección de entrega.',
    path: ['deliveryAddress'],
  })

export type TCheckoutFormValues = z.infer<typeof checkoutSchema>
