export const EQuoteStatus = {
  DRAFT: 'draft',
  SENT: 'sent',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
  EXPIRED: 'expired',
} as const
export type EQuoteStatus = (typeof EQuoteStatus)[keyof typeof EQuoteStatus]

export interface IQuoteLineItem {
  id: string
  productId: string
  productName: string
  quantity: number
  unitPrice: number
  discount: number
  ivaRate: number
}

export interface IQuote {
  id: string
  number: string
  customerId: string
  customerName: string
  date: string
  validUntil: string
  notes: string | null
  status: EQuoteStatus
  items: IQuoteLineItem[]
  subtotal: number
  discounts: number
  taxes: number
  total: number
}

export interface IQuoteListItem {
  id: string
  number: string
  date: string
  customerName: string
  validUntil: string
  total: number
  status: EQuoteStatus
}

export interface IQuoteFilters {
  search: string
  status: EQuoteStatus | null
}
