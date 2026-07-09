export const EInvoiceStatus = {
  PAID: 'paid',
  PENDING: 'pending',
  VOIDED: 'voided',
} as const
export type EInvoiceStatus = (typeof EInvoiceStatus)[keyof typeof EInvoiceStatus]

export interface IInvoiceLineItem {
  id: string
  productName: string
  quantity: number
  unitPrice: number
  discount: number
  ivaRate: number
}

/** Full invoice record as returned by the API. */
export interface IInvoice {
  id: string
  number: string
  date: string
  status: EInvoiceStatus
  customerId: string
  customerName: string
  saleId: string
  saleNumber: string
  lines: IInvoiceLineItem[]
  subtotal: number
  discounts: number
  taxes: number
  total: number
}

/** Denormalized row shape used by the invoices DataTable. */
export interface IInvoiceListItem {
  id: string
  number: string
  date: string
  customerName: string
  saleNumber: string
  total: number
  status: EInvoiceStatus
}

export interface IInvoiceFilters {
  search: string
  customerId: string | null
  status: EInvoiceStatus | null
  dateFrom: string | null
  dateTo: string | null
}
