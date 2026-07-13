// TS `enum` declarations are disallowed by the `erasableSyntaxOnly` compiler
// option (they emit runtime code), so enum-like sets use this
// const-object-plus-derived-type pattern instead — `EProductStatus.ACTIVE`
// still works as a value and `EProductStatus` still works as a type.
export const EProductStatus = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
} as const
export type EProductStatus = (typeof EProductStatus)[keyof typeof EProductStatus]

export interface ICatalogOption {
  id: string
  name: string
}

/** A sellable presentation of a product (e.g. "Botella 750ml", "Caja x12") — a child collection, not a single FK on Product. */
export interface IPresentation {
  id: string
  productId: string
  name: string
  volumeMilliliters: number
  equivalentUnits: number
}

/** A product photo — a child collection like IPresentation, not a field on IProduct. Just a URL (no
 * file upload exists in this system); exactly one per product should be isPrimary. */
export interface IProductImage {
  id: string
  productId: string
  url: string
  isPrimary: boolean
  displayOrder: number
}

/** Full product record as returned by the API — mirrors the backend's `ProductResponse` exactly.
 * Barcodes/images/presentations/taxes are separate per-product sub-resources (their own endpoints),
 * not inline fields here. */
export interface IProduct {
  id: string
  sku: string
  name: string
  description: string | null
  status: EProductStatus

  categoryId: string
  categoryName: string
  brandId: string
  brandName: string
  unitId: string
  unitName: string

  price: number
  currency: string
  alcoholPercentage: number | null
  volumeMilliliters: number | null
}

/** Denormalized row shape used by the products DataTable — same real fields as `IProduct`. */
export interface IProductListItem {
  id: string
  sku: string
  name: string
  categoryName: string
  brandName: string
  price: number
  status: EProductStatus
}

export interface IProductFilters {
  search: string
  categoryId: string | null
  brandId: string | null
  status: EProductStatus | null
}

export interface IProductSummary {
  status: EProductStatus
  currentStock: number
  salesThisMonth: number
  margin: number
  profitability: number
  lastPurchaseDate: string | null
  lastSaleDate: string | null
}

export type TProductHistoryEventType =
  | 'created'
  | 'price-changed'
  | 'purchase-registered'
  | 'sale-registered'
  | 'stock-adjusted'
  | 'status-changed'

export interface IProductHistoryEvent {
  id: string
  type: TProductHistoryEventType
  description: string
  userName: string
  createdAt: string
}

export interface IProductImportError {
  row: number
  message: string
}

export interface IProductImportResult {
  totalRows: number
  successCount: number
  errorCount: number
  errors: IProductImportError[]
}
