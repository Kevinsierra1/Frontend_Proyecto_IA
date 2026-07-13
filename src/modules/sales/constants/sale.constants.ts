import { Banknote, CreditCard, Landmark, Wallet, type LucideIcon } from 'lucide-react'

import { EPaymentMethod, ESaleOrigin, ESaleStatus } from '@/modules/sales/types/sale.types'
import { EQuoteStatus } from '@/modules/sales/types/quote.types'

export const PAYMENT_METHOD_LABEL: Record<EPaymentMethod, string> = {
  [EPaymentMethod.CASH]: 'Efectivo',
  [EPaymentMethod.DEBIT_CARD]: 'Tarjeta débito',
  [EPaymentMethod.CREDIT_CARD]: 'Tarjeta crédito',
  [EPaymentMethod.TRANSFER]: 'Transferencia',
  [EPaymentMethod.WALLET]: 'Billetera digital',
}

export const PAYMENT_METHOD_ICON: Record<EPaymentMethod, LucideIcon> = {
  [EPaymentMethod.CASH]: Banknote,
  [EPaymentMethod.DEBIT_CARD]: CreditCard,
  [EPaymentMethod.CREDIT_CARD]: CreditCard,
  [EPaymentMethod.TRANSFER]: Landmark,
  [EPaymentMethod.WALLET]: Wallet,
}

export const PAYMENT_METHOD_OPTIONS = Object.values(EPaymentMethod).map((value) => ({
  value,
  label: PAYMENT_METHOD_LABEL[value],
}))

// Mirrors PosModule.MapPaymentMethod (backend, private to that module) — the frontend's
// lowercase-underscore codes aren't valid Domain.Sales.Enums.PaymentMethod names, so any direct
// call to POST /payments (bypassing the POS checkout endpoint) must translate them itself.
export const PAYMENT_METHOD_BACKEND_CODE: Record<EPaymentMethod, string> = {
  [EPaymentMethod.CASH]: 'Cash',
  [EPaymentMethod.DEBIT_CARD]: 'DebitCard',
  [EPaymentMethod.CREDIT_CARD]: 'CreditCard',
  [EPaymentMethod.TRANSFER]: 'Transfer',
  [EPaymentMethod.WALLET]: 'Nequi',
}

export const SALE_STATUS_LABEL: Record<ESaleStatus, string> = {
  [ESaleStatus.COMPLETED]: 'Completada',
  [ESaleStatus.SUSPENDED]: 'Suspendida',
  [ESaleStatus.VOIDED]: 'Anulada',
  [ESaleStatus.REFUNDED]: 'Devuelta',
}

export const SALE_STATUS_VARIANT: Record<ESaleStatus, 'success' | 'warning' | 'danger' | 'neutral'> = {
  [ESaleStatus.COMPLETED]: 'success',
  [ESaleStatus.SUSPENDED]: 'warning',
  [ESaleStatus.VOIDED]: 'danger',
  [ESaleStatus.REFUNDED]: 'neutral',
}

export const SALE_STATUS_OPTIONS = Object.values(ESaleStatus).map((value) => ({
  value,
  label: SALE_STATUS_LABEL[value],
}))

// Record<string, ...> (not Record<ESaleOrigin, ...>) — SaleOrigin is a plain string column
// server-side, not a real enum, so an unrecognized value must fall back gracefully, not crash.
export const SALE_ORIGIN_LABEL: Record<string, string> = {
  [ESaleOrigin.POS]: 'Presencial (POS)',
  [ESaleOrigin.ONLINE]: 'Tienda en línea',
  [ESaleOrigin.CHATBOT]: 'Chatbot',
  [ESaleOrigin.QUOTE]: 'Cotización',
}

export const SALE_ORIGIN_VARIANT: Record<string, 'neutral' | 'info' | 'premium'> = {
  [ESaleOrigin.POS]: 'neutral',
  [ESaleOrigin.ONLINE]: 'info',
  [ESaleOrigin.CHATBOT]: 'premium',
  [ESaleOrigin.QUOTE]: 'neutral',
}

export const QUOTE_STATUS_LABEL: Record<EQuoteStatus, string> = {
  [EQuoteStatus.DRAFT]: 'Borrador',
  [EQuoteStatus.SENT]: 'Enviada',
  [EQuoteStatus.ACCEPTED]: 'Aceptada',
  [EQuoteStatus.REJECTED]: 'Rechazada',
  [EQuoteStatus.EXPIRED]: 'Vencida',
}

export const QUOTE_STATUS_VARIANT: Record<EQuoteStatus, 'neutral' | 'info' | 'success' | 'danger' | 'warning'> = {
  [EQuoteStatus.DRAFT]: 'neutral',
  [EQuoteStatus.SENT]: 'info',
  [EQuoteStatus.ACCEPTED]: 'success',
  [EQuoteStatus.REJECTED]: 'danger',
  [EQuoteStatus.EXPIRED]: 'warning',
}

export const QUOTE_STATUS_OPTIONS = Object.values(EQuoteStatus).map((value) => ({
  value,
  label: QUOTE_STATUS_LABEL[value],
}))

export const DEFAULT_SALES_PAGE_SIZE = 10

export const DEFAULT_CUSTOMER_LABEL = 'Cliente de contado'
