export const EPaymentMethodType = {
  CASH: 'cash',
  DEBIT_CARD: 'debit_card',
  CREDIT_CARD: 'credit_card',
  TRANSFER: 'transfer',
  WALLET: 'wallet',
  OTHER: 'other',
} as const
export type EPaymentMethodType = (typeof EPaymentMethodType)[keyof typeof EPaymentMethodType]

/** A payment method available for selection in the POS (admin-configured). */
export interface IPaymentMethodConfig {
  id: string
  name: string
  type: EPaymentMethodType
  enabled: boolean
  fee: number | null
  createdAt: string
}
