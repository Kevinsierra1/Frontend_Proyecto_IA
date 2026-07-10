// TS `enum` declarations are disallowed by the `erasableSyntaxOnly` compiler
// option (they emit runtime code), so enum-like sets use this
// const-object-plus-derived-type pattern instead — `EProductStatus.ACTIVE`
// still works as a value and `EProductStatus` still works as a type.
export const EProductStatus = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
} as const
export type EProductStatus = (typeof EProductStatus)[keyof typeof EProductStatus]

export const ELiquorType = {
  WHISKY: 'whisky',
  RON: 'ron',
  VODKA: 'vodka',
  GINEBRA: 'ginebra',
  TEQUILA: 'tequila',
  VINO: 'vino',
  CERVEZA: 'cerveza',
  AGUARDIENTE: 'aguardiente',
  BRANDY: 'brandy',
  LICOR: 'licor',
  OTRO: 'otro',
} as const
export type ELiquorType = (typeof ELiquorType)[keyof typeof ELiquorType]

export interface ICatalogOption {
  id: string
  name: string
}

export interface IProductGalleryImage {
  id: string
  url: string
  position: number
}

/** A sellable presentation of a product (e.g. "Botella 750ml", "Caja x12") — a child collection, not a single FK on Product. */
export interface IPresentation {
  id: string
  productId: string
  name: string
  volumeMilliliters: number
  equivalentUnits: number
}

/** Full product record as returned by the API. */
export interface IProduct {
  id: string
  sku: string
  barcode: string | null
  name: string
  description: string | null
  status: EProductStatus

  categoryId: string
  categoryName: string
  brandId: string
  brandName: string
  liquorType: ELiquorType
  presentationId: string
  presentationName: string
  unitId: string
  unitName: string

  purchasePrice: number
  salePrice: number
  ivaRate: number
  maxDiscount: number

  minStock: number
  maxStock: number
  tracksLots: boolean
  tracksExpiration: boolean
  allowsFractioning: boolean

  mainImageUrl: string | null
  gallery: IProductGalleryImage[]

  currentStock: number
  createdAt: string
  updatedAt: string
}

/** Denormalized row shape used by the products DataTable. */
export interface IProductListItem {
  id: string
  sku: string
  barcode: string | null
  name: string
  categoryName: string
  brandName: string
  presentationName: string
  purchasePrice: number
  salePrice: number
  currentStock: number
  minStock: number
  status: EProductStatus
  mainImageUrl: string | null
}

export interface IProductFilters {
  search: string
  categoryId: string | null
  brandId: string | null
  status: EProductStatus | null
  stock: 'all' | 'critical' | 'out'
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
