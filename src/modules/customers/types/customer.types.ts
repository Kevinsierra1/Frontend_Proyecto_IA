export const ECustomerDocumentType = {
  CC: 'cc',
  CE: 'ce',
  NIT: 'nit',
  PASSPORT: 'passport',
} as const
export type ECustomerDocumentType = (typeof ECustomerDocumentType)[keyof typeof ECustomerDocumentType]

export const ECustomerStatus = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
} as const
export type ECustomerStatus = (typeof ECustomerStatus)[keyof typeof ECustomerStatus]

/** Full customer record as returned by the API. */
export interface ICustomer {
  id: string
  document: string
  documentType: ECustomerDocumentType
  firstName: string
  lastName: string
  birthDate: string | null
  status: ECustomerStatus

  phone: string | null
  mobile: string | null
  email: string | null

  country: string | null
  department: string | null
  city: string | null
  address: string | null

  isFrequent: boolean
  creditLimit: number | null
  notes: string | null

  createdAt: string
  updatedAt: string
}

/** Denormalized row shape used by the customers DataTable. */
export interface ICustomerListItem {
  id: string
  document: string
  fullName: string
  phone: string | null
  city: string | null
  purchaseCount: number
  status: ECustomerStatus
}

export interface ICustomerFilters {
  search: string
  city: string | null
  status: ECustomerStatus | null
  isFrequent: boolean | null
  registeredFrom: string | null
  registeredTo: string | null
}

export interface ICustomerOption {
  id: string
  name: string
  document: string
}

export interface ICustomerRecentPurchase {
  id: string
  saleNumber: string
  date: string
  itemCount: number
  total: number
}

export interface ICustomerFavoriteProduct {
  id: string
  productId: string
  productName: string
  imageUrl: string | null
  purchaseCount: number
}

export interface ICustomerInvoiceSummary {
  id: string
  number: string
  date: string
  total: number
  status: string
}

export interface ICustomerReturnSummary {
  id: string
  saleNumber: string
  date: string
  reason: string
  total: number
}

export interface ICustomerHistoryEvent {
  id: string
  description: string
  userName: string
  createdAt: string
}

export interface ICustomerSummary {
  totalCustomers: number
  newThisMonth: number
}
