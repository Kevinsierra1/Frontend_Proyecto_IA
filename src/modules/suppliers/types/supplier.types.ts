export const ESupplierStatus = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
} as const
export type ESupplierStatus = (typeof ESupplierStatus)[keyof typeof ESupplierStatus]

/** Full supplier record as returned by the API. */
export interface ISupplier {
  id: string
  nit: string
  name: string
  contactName: string | null
  status: ESupplierStatus

  phone: string | null
  mobile: string | null
  email: string | null

  country: string | null
  department: string | null
  city: string | null
  address: string | null

  paymentTerms: string | null
  deliveryTime: string | null
  notes: string | null

  createdAt: string
  updatedAt: string
}

/** Denormalized row shape used by the suppliers DataTable. */
export interface ISupplierListItem {
  id: string
  nit: string
  name: string
  phone: string | null
  city: string | null
  purchaseCount: number
  status: ESupplierStatus
}

export interface ISupplierFilters {
  search: string
  city: string | null
  status: ESupplierStatus | null
  registeredFrom: string | null
  registeredTo: string | null
}

export interface ISupplierOption {
  id: string
  name: string
  nit: string
}

export interface ISupplierPurchaseSummary {
  id: string
  orderNumber: string
  date: string
  itemCount: number
  total: number
}

export interface ISupplierSuppliedProduct {
  id: string
  productId: string
  productName: string
  imageUrl: string | null
  purchaseCount: number
}

export interface ISupplierStats {
  totalPurchased: number
  lastPurchaseDate: string | null
}

export interface ISupplierHistoryEvent {
  id: string
  description: string
  userName: string
  createdAt: string
}
