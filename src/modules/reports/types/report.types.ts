export const EReportType = {
  SALES_BY_DATE: 'sales_by_date',
  SALES_BY_PRODUCT: 'sales_by_product',
  SALES_BY_CATEGORY: 'sales_by_category',
  SALES_BY_CUSTOMER: 'sales_by_customer',
  SALES_BY_CASHIER: 'sales_by_cashier',
  PAYMENT_METHODS: 'payment_methods',
  TOP_PRODUCTS: 'top_products',
} as const
export type EReportType = (typeof EReportType)[keyof typeof EReportType]

/**
 * Every quick report (FDS-007 §10) reduces to the same shape: a labeled
 * row with a total and an optional quantity — this lets a single page
 * render all seven report types instead of building one screen each.
 */
export interface IReportDataPoint {
  label: string
  quantity: number | null
  total: number
}

export interface IReportFilters {
  dateFrom: string | null
  dateTo: string | null
}

export interface IReportResult {
  type: EReportType
  generatedAt: string
  rows: IReportDataPoint[]
}
