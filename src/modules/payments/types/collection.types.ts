import type { EPaymentMethodType } from '@/modules/payments/types/payment-method.types'

/** A single collected payment, flattened across all sales (for reconciliation). */
export interface ICollectionListItem {
  id: string
  date: string
  saleId: string
  saleNumber: string
  customerName: string
  cashierName: string
  method: EPaymentMethodType
  amount: number
  reference: string | null
}

export interface ICollectionFilters {
  search: string
  method: EPaymentMethodType | null
  dateFrom: string | null
  dateTo: string | null
}
