// TS `enum` is disallowed by the `erasableSyntaxOnly` compiler option in this
// project — enum-like sets use the const-object-plus-derived-type pattern.
export const EPaymentMethod = {
  CASH: 'cash',
  DEBIT_CARD: 'debit_card',
  CREDIT_CARD: 'credit_card',
  TRANSFER: 'transfer',
  WALLET: 'wallet',
} as const
export type EPaymentMethod = (typeof EPaymentMethod)[keyof typeof EPaymentMethod]

export const ESaleStatus = {
  COMPLETED: 'completed',
  SUSPENDED: 'suspended',
  VOIDED: 'voided',
  REFUNDED: 'refunded',
} as const
export type ESaleStatus = (typeof ESaleStatus)[keyof typeof ESaleStatus]

// Matches the backend's `FulfillmentType.ToString()` (PascalCase C# enum name), unlike this file's
// other enums (lowercase-underscore) — only storefront orders carry a real distinction, a POS sale is
// always backfilled to Pickup.
export const EFulfillmentType = {
  PICKUP: 'Pickup',
  DELIVERY: 'Delivery',
} as const
export type EFulfillmentType = (typeof EFulfillmentType)[keyof typeof EFulfillmentType]

export interface IPOSProduct {
  id: string
  name: string
  sku: string
  barcode: string | null
  presentationName: string
  price: number
  ivaRate: number
  stock: number
  imageUrl: string | null
}

export interface ICustomerOption {
  id: string
  name: string
  document: string
  loyaltyPoints: number
}

export interface ICartLine {
  id: string
  productId: string
  productName: string
  presentationName: string
  imageUrl: string | null
  quantity: number
  unitPrice: number
  discount: number
  ivaRate: number
  stock: number
}

export interface IPaymentSplit {
  id: string
  method: EPaymentMethod
  amount: number
  reference: string | null
}

export interface ICheckoutPayload {
  customerId: string | null
  lines: Array<Pick<ICartLine, 'productId' | 'quantity' | 'unitPrice' | 'discount' | 'ivaRate'>>
  payments: Array<Pick<IPaymentSplit, 'method' | 'amount' | 'reference'>>
  notes: string | null
}

export interface ISuspendedSale {
  id: string
  number: string
  customerName: string
  date: string
  total: number
  itemCount: number
}

export interface ISaleReceipt {
  id: string
  number: string
  date: string
  customerName: string
  cashierName: string
  lines: ICartLine[]
  subtotal: number
  discounts: number
  taxes: number
  total: number
  payments: IPaymentSplit[]
}

export interface ISaleListItem {
  id: string
  number: string
  date: string
  customerName: string
  cashierName: string
  paymentMethod: EPaymentMethod
  total: number
  status: ESaleStatus
  fulfillmentType: EFulfillmentType
  preferredPaymentMethod: string | null
  hasRegisteredPayment: boolean
}

export interface ISaleFilters {
  search: string
  dateFrom: string | null
  dateTo: string | null
  customerId: string | null
  cashierId: string | null
  status: ESaleStatus | null
  paymentMethod: EPaymentMethod | null
}

export interface ISale {
  id: string
  number: string
  status: ESaleStatus
  customerName: string
  cashierName: string
  date: string
  lines: ICartLine[]
  subtotal: number
  discounts: number
  taxes: number
  total: number
  payments: IPaymentSplit[]
  fulfillmentType: EFulfillmentType
  deliveryRecipientName: string | null
  deliveryPhone: string | null
  deliveryAddress: string | null
  preferredPaymentMethod: string | null
}

export interface ISaleHistoryEvent {
  id: string
  description: string
  userName: string
  createdAt: string
}

export interface ISalesSummary {
  todayTotal: number
  monthTotal: number
  averageTicket: number
  transactionCount: number
  productsSold: number
  customersServed: number
}

export interface ISalesHourlyPoint {
  hour: string
  total: number
}
