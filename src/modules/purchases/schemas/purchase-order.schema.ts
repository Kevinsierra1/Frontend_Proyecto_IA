import { z } from 'zod'

import { ECurrency } from '@/modules/purchases/types/purchase.types'

export const purchaseOrderLineItemSchema = z.object({
  id: z.string(),
  productId: z.string().min(1, 'Selecciona un producto.'),
  productName: z.string(),
  quantity: z.number().min(1, 'La cantidad debe ser mayor a 0.'),
  unitPrice: z.number().min(0, 'El precio no puede ser negativo.'),
  discount: z.number().min(0).max(100, 'El descuento no puede superar 100%.'),
  ivaRate: z.number().min(0).max(100, 'El IVA no puede superar 100%.'),
})

export const purchaseOrderSchema = z.object({
  supplierId: z.string().min(1, 'Selecciona un proveedor.'),
  date: z.date(),
  estimatedDeliveryDate: z.date().nullable(),
  currency: z.enum(ECurrency),
  notes: z.string().max(1000).nullable(),
  items: z.array(purchaseOrderLineItemSchema).min(1, 'Agrega al menos un producto a la orden.'),
})

export type TPurchaseOrderLineItemValues = z.infer<typeof purchaseOrderLineItemSchema>
export type TPurchaseOrderFormValues = z.infer<typeof purchaseOrderSchema>

export const PURCHASE_ORDER_FORM_DEFAULT_VALUES: TPurchaseOrderFormValues = {
  supplierId: '',
  date: new Date(),
  estimatedDeliveryDate: null,
  currency: ECurrency.COP,
  notes: null,
  items: [],
}

export function createEmptyLineItem(): TPurchaseOrderLineItemValues {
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

export function computeLineSubtotal(item: TPurchaseOrderLineItemValues): number {
  const gross = item.quantity * item.unitPrice
  const afterDiscount = gross - gross * (item.discount / 100)
  return afterDiscount + afterDiscount * (item.ivaRate / 100)
}

export function computeOrderTotals(items: TPurchaseOrderLineItemValues[]) {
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
