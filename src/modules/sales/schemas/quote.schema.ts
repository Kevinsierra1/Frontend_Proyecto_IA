import { z } from 'zod'

export const quoteLineItemSchema = z.object({
  id: z.string(),
  productId: z.string().min(1, 'Selecciona un producto.'),
  productName: z.string(),
  quantity: z.number().min(1, 'La cantidad debe ser mayor a 0.'),
  unitPrice: z.number().min(0, 'El precio no puede ser negativo.'),
  discount: z.number().min(0).max(100, 'El descuento no puede superar 100%.'),
  ivaRate: z.number().min(0).max(100, 'El IVA no puede superar 100%.'),
})

export const quoteSchema = z.object({
  customerId: z.string().min(1, 'Selecciona un cliente.'),
  date: z.date(),
  validUntil: z.date(),
  notes: z.string().max(1000).nullable(),
  items: z.array(quoteLineItemSchema).min(1, 'Agrega al menos un producto a la cotización.'),
})

export type TQuoteLineItemValues = z.infer<typeof quoteLineItemSchema>
export type TQuoteFormValues = z.infer<typeof quoteSchema>

export const QUOTE_FORM_DEFAULT_VALUES: TQuoteFormValues = {
  customerId: '',
  date: new Date(),
  validUntil: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
  notes: null,
  items: [],
}

export function createEmptyQuoteLineItem(): TQuoteLineItemValues {
  return {
    id: crypto.randomUUID(),
    productId: '',
    productName: '',
    quantity: 1,
    unitPrice: 0,
    discount: 0,
    ivaRate: 19,
  }
}

export function computeQuoteTotals(items: TQuoteLineItemValues[]) {
  let subtotal = 0
  let discounts = 0
  let taxes = 0

  for (const item of items) {
    const gross = item.quantity * item.unitPrice
    const discountAmount = gross * (item.discount / 100)
    const afterDiscount = gross - discountAmount
    const taxAmount = afterDiscount * (item.ivaRate / 100)

    subtotal += gross
    discounts += discountAmount
    taxes += taxAmount
  }

  return { subtotal, discounts, taxes, total: subtotal - discounts + taxes }
}
