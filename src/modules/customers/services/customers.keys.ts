import type { IListCustomersParams } from './customers.service'

export const customersKeys = {
  all: ['customers'] as const,
  lists: () => [...customersKeys.all, 'list'] as const,
  list: (params: IListCustomersParams) => [...customersKeys.lists(), params] as const,
  details: () => [...customersKeys.all, 'detail'] as const,
  detail: (id: string) => [...customersKeys.details(), id] as const,
  options: (search: string) => [...customersKeys.all, 'options', search] as const,
  purchases: (id: string) => [...customersKeys.all, 'purchases', id] as const,
  favoriteProducts: (id: string) => [...customersKeys.all, 'favorite-products', id] as const,
  invoices: (id: string) => [...customersKeys.all, 'invoices', id] as const,
  returns: (id: string) => [...customersKeys.all, 'returns', id] as const,
  history: (id: string) => [...customersKeys.all, 'history', id] as const,
  summary: ['customers', 'summary'] as const,
}
