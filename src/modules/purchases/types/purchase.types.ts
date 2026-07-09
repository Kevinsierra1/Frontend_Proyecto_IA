// TS `enum` is disallowed by the `erasableSyntaxOnly` compiler option in this
// project — enum-like sets use the const-object-plus-derived-type pattern.
export const EPurchaseOrderStatus = {
  DRAFT: 'draft',
  PENDING: 'pending',
  APPROVED: 'approved',
  PARTIALLY_RECEIVED: 'partially_received',
  RECEIVED: 'received',
  CANCELLED: 'cancelled',
} as const
export type EPurchaseOrderStatus = (typeof EPurchaseOrderStatus)[keyof typeof EPurchaseOrderStatus]

export const ECurrency = {
  COP: 'COP',
  USD: 'USD',
} as const
export type ECurrency = (typeof ECurrency)[keyof typeof ECurrency]

export const EReturnStatus = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
} as const
export type EReturnStatus = (typeof EReturnStatus)[keyof typeof EReturnStatus]

export interface ISupplierOption {
  id: string
  name: string
  nit: string
}

export interface IPurchaseProductOption {
  id: string
  name: string
  sku: string
  lastPurchasePrice: number
  ivaRate: number
}

export interface IPurchaseOrderLineItem {
  id: string
  productId: string
  productName: string
  quantity: number
  unitPrice: number
  discount: number
  ivaRate: number
}

export interface IPurchaseOrder {
  id: string
  number: string
  supplierId: string
  supplierName: string
  date: string
  estimatedDeliveryDate: string | null
  currency: ECurrency
  notes: string | null
  status: EPurchaseOrderStatus
  responsibleName: string
  items: IPurchaseOrderLineItem[]
  subtotal: number
  taxes: number
  discounts: number
  total: number
  createdAt: string
}

export interface IPurchaseOrderListItem {
  id: string
  number: string
  date: string
  supplierName: string
  total: number
  status: EPurchaseOrderStatus
  responsibleName: string
}

export interface IPurchaseOrderFilters {
  search: string
  supplierId: string | null
  status: EPurchaseOrderStatus | null
}

export interface IPurchaseSummary {
  monthlyTotal: number
  pendingOrders: number
  pendingReceptions: number
  activeSuppliers: number
  averageCost: number
  pendingProducts: number
}

export interface IPurchaseChartPoint {
  month: string
  total: number
}

export interface IReceptionLine {
  id: string
  productId: string
  productName: string
  expectedQty: number
  receivedQty: number
  lotCode: string | null
  expirationDate: string | null
  notes: string | null
}

export interface IReceptionListItem {
  id: string
  orderId: string
  orderNumber: string
  productName: string
  receivedQty: number
  pendingQty: number
  userName: string
  date: string
}

export interface IPurchaseOrderHistoryEvent {
  id: string
  description: string
  userName: string
  createdAt: string
}

export interface IReturn {
  id: string
  orderId: string
  orderNumber: string
  supplierName: string
  productId: string
  productName: string
  quantity: number
  reason: string
  notes: string | null
  status: EReturnStatus
  date: string
}
