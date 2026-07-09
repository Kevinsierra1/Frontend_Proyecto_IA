import { EPaymentMethodType } from '@/modules/payments/types/payment-method.types'

export const PAYMENT_METHOD_TYPE_LABEL: Record<EPaymentMethodType, string> = {
  [EPaymentMethodType.CASH]: 'Efectivo',
  [EPaymentMethodType.DEBIT_CARD]: 'Tarjeta débito',
  [EPaymentMethodType.CREDIT_CARD]: 'Tarjeta crédito',
  [EPaymentMethodType.TRANSFER]: 'Transferencia',
  [EPaymentMethodType.WALLET]: 'Billetera digital',
  [EPaymentMethodType.OTHER]: 'Otro',
}

export const PAYMENT_METHOD_TYPE_OPTIONS = Object.values(EPaymentMethodType).map((value) => ({
  value,
  label: PAYMENT_METHOD_TYPE_LABEL[value],
}))

export const DEFAULT_PAYMENTS_PAGE_SIZE = 10
