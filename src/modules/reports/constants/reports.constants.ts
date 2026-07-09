import { EReportType } from '@/modules/reports/types/report.types'

export const REPORT_TYPE_LABEL: Record<EReportType, string> = {
  [EReportType.SALES_BY_DATE]: 'Ventas por fecha',
  [EReportType.SALES_BY_PRODUCT]: 'Ventas por producto',
  [EReportType.SALES_BY_CATEGORY]: 'Ventas por categoría',
  [EReportType.SALES_BY_CUSTOMER]: 'Ventas por cliente',
  [EReportType.SALES_BY_CASHIER]: 'Ventas por cajero',
  [EReportType.PAYMENT_METHODS]: 'Métodos de pago',
  [EReportType.TOP_PRODUCTS]: 'Productos más vendidos',
}

export const REPORT_TYPE_OPTIONS = Object.values(EReportType).map((value) => ({
  value,
  label: REPORT_TYPE_LABEL[value],
}))

export const REPORT_LABEL_COLUMN: Record<EReportType, string> = {
  [EReportType.SALES_BY_DATE]: 'Fecha',
  [EReportType.SALES_BY_PRODUCT]: 'Producto',
  [EReportType.SALES_BY_CATEGORY]: 'Categoría',
  [EReportType.SALES_BY_CUSTOMER]: 'Cliente',
  [EReportType.SALES_BY_CASHIER]: 'Cajero',
  [EReportType.PAYMENT_METHODS]: 'Método de pago',
  [EReportType.TOP_PRODUCTS]: 'Producto',
}
