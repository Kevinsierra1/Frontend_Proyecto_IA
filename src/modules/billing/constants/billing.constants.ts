import { EInvoiceStatus } from '@/modules/billing/types/invoice.types'
import { ENoteStatus } from '@/modules/billing/types/note.types'

export const INVOICE_STATUS_LABEL: Record<EInvoiceStatus, string> = {
  [EInvoiceStatus.PAID]: 'Pagada',
  [EInvoiceStatus.PENDING]: 'Pendiente',
  [EInvoiceStatus.VOIDED]: 'Anulada',
}

export const INVOICE_STATUS_VARIANT: Record<EInvoiceStatus, 'success' | 'warning' | 'danger'> = {
  [EInvoiceStatus.PAID]: 'success',
  [EInvoiceStatus.PENDING]: 'warning',
  [EInvoiceStatus.VOIDED]: 'danger',
}

export const INVOICE_STATUS_OPTIONS = Object.values(EInvoiceStatus).map((value) => ({
  value,
  label: INVOICE_STATUS_LABEL[value],
}))

export const NOTE_STATUS_LABEL: Record<ENoteStatus, string> = {
  [ENoteStatus.ISSUED]: 'Emitida',
  [ENoteStatus.APPLIED]: 'Aplicada',
  [ENoteStatus.VOIDED]: 'Anulada',
}

export const NOTE_STATUS_VARIANT: Record<ENoteStatus, 'info' | 'success' | 'danger'> = {
  [ENoteStatus.ISSUED]: 'info',
  [ENoteStatus.APPLIED]: 'success',
  [ENoteStatus.VOIDED]: 'danger',
}

export const NOTE_STATUS_OPTIONS = Object.values(ENoteStatus).map((value) => ({
  value,
  label: NOTE_STATUS_LABEL[value],
}))

export const DEFAULT_BILLING_PAGE_SIZE = 10
