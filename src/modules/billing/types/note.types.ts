export const ENoteStatus = {
  ISSUED: 'issued',
  APPLIED: 'applied',
  VOIDED: 'voided',
} as const
export type ENoteStatus = (typeof ENoteStatus)[keyof typeof ENoteStatus]

interface INoteBase {
  id: string
  number: string
  date: string
  status: ENoteStatus
  invoiceId: string
  invoiceNumber: string
  customerId: string
  customerName: string
  reason: string
  amount: number
}

/** Full credit note record — reduces a previously issued invoice (returns, discounts, billing errors). */
export type ICreditNote = INoteBase

/** Full debit note record — increases a previously issued invoice (extra charges, interest). */
export type IDebitNote = INoteBase

export interface INoteListItem {
  id: string
  number: string
  date: string
  invoiceNumber: string
  customerName: string
  reason: string
  amount: number
  status: ENoteStatus
}

export interface INoteFilters {
  search: string
  customerId: string | null
  status: ENoteStatus | null
  dateFrom: string | null
  dateTo: string | null
}
