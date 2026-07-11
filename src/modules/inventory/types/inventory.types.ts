// TS `enum` is disallowed by the `erasableSyntaxOnly` compiler option in this
// project — enum-like sets use the const-object-plus-derived-type pattern.
export const EStockStatus = {
  NORMAL: 'normal',
  LOW: 'low',
  CRITICAL: 'critical',
  OUT: 'out',
} as const
export type EStockStatus = (typeof EStockStatus)[keyof typeof EStockStatus]

export const EMovementType = {
  PURCHASE: 'purchase',
  SALE: 'sale',
  ADJUSTMENT: 'adjustment',
  RETURN: 'return',
  TRANSFER: 'transfer',
  WASTE: 'waste',
  CORRECTION: 'correction',
} as const
export type EMovementType = (typeof EMovementType)[keyof typeof EMovementType]

export const ELotStatus = {
  ACTIVE: 'active',
  EXPIRING: 'expiring',
  EXPIRED: 'expired',
} as const
export type ELotStatus = (typeof ELotStatus)[keyof typeof ELotStatus]

export const EAdjustmentType = {
  INCREASE: 'increase',
  DECREASE: 'decrease',
} as const
export type EAdjustmentType = (typeof EAdjustmentType)[keyof typeof EAdjustmentType]

export const EAdjustmentStatus = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
} as const
export type EAdjustmentStatus = (typeof EAdjustmentStatus)[keyof typeof EAdjustmentStatus]

/** Mirrors the backend's real `ProductOptionResponse` — no `tracksLots`/`currentStock` (neither
 * exists on `Product`; real stock is per-warehouse, resolved separately). */
export interface IProductOption {
  id: string
  name: string
  sku: string
}

export interface ILotOption {
  id: string
  code: string
  expirationDate: string | null
}

export interface ILocationOption {
  id: string
  name: string
}

export interface IStockItem {
  id: string
  productId: string
  productName: string
  productImageUrl: string | null
  sku: string
  lotCode: string | null
  currentStock: number
  availableStock: number
  reservedStock: number
  minStock: number
  locationId: string
  locationName: string
  status: EStockStatus
}

export interface IStockFilters {
  search: string
  categoryId: string | null
  brandId: string | null
  locationId: string | null
  status: EStockStatus | null
  expiringSoon: boolean
}

export interface IInventorySummary {
  totalValue: number
  outOfStockCount: number
  criticalStockCount: number
  expiringCount: number
  todayEntries: number
  todaySales: number
}

export interface IMovementPoint {
  date: string
  entries: number
  exits: number
}

export interface IMovement {
  id: string
  date: string
  type: EMovementType
  documentLabel: string | null
  documentUrl: string | null
  productId: string
  productName: string
  lotCode: string | null
  entryQty: number
  exitQty: number
  balance: number
  unitCost: number | null
  userName: string
  notes: string | null
}

export interface IMovementFilters {
  productId: string | null
  lotId: string | null
  type: EMovementType | null
  dateFrom: string | null
  dateTo: string | null
}

export interface ILot {
  id: string
  code: string
  productId: string
  productName: string
  quantity: number
  entryDate: string
  expirationDate: string | null
  daysRemaining: number | null
  status: ELotStatus
  locationName: string
}

export interface IAdjustment {
  id: string
  date: string
  productId: string
  productName: string
  lotCode: string | null
  type: EAdjustmentType
  quantity: number
  reason: string
  notes: string | null
  status: EAdjustmentStatus
  userName: string
}

export interface ILocation {
  id: string
  name: string
  type: string
  address: string | null
  status: 'active' | 'inactive'
  productsCount: number
}
