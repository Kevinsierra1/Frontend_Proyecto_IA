import type { TListSalesParams } from './sales.service'
import type { TListQuotesParams } from './quotes.service'

export const salesKeys = {
  posProducts: (search: string) => ['sales', 'pos-products', search] as const,
  customerOptions: (search: string) => ['sales', 'customer-options', search] as const,
  suspended: ['sales', 'suspended'] as const,
  summary: ['sales', 'summary'] as const,
  hourlyChart: ['sales', 'hourly-chart'] as const,
  list: (params: TListSalesParams) => ['sales', 'list', params] as const,
  detail: (id: string) => ['sales', 'detail', id] as const,
  history: (id: string) => ['sales', 'history', id] as const,
}

export const quotesKeys = {
  list: (params: TListQuotesParams) => ['quotes', 'list', params] as const,
  detail: (id: string) => ['quotes', 'detail', id] as const,
}
