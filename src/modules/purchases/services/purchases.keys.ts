import type { TListOrdersParams, TListReceptionsParams, TListReturnsParams } from './purchases.service'

export const purchasesKeys = {
  summary: ['purchases', 'summary'] as const,
  monthlyChart: ['purchases', 'monthly-chart'] as const,
  orders: (params: TListOrdersParams) => ['purchases', 'orders', params] as const,
  order: (id: string) => ['purchases', 'orders', 'detail', id] as const,
  orderHistory: (id: string) => ['purchases', 'orders', 'history', id] as const,
  receptions: (params: TListReceptionsParams) => ['purchases', 'receptions', params] as const,
  returns: (params: TListReturnsParams) => ['purchases', 'returns', params] as const,
  supplierOptions: (search: string) => ['purchases', 'supplier-options', search] as const,
  productOptions: (search: string) => ['purchases', 'product-options', search] as const,
  approvedOrderOptions: ['purchases', 'approved-order-options'] as const,
}
