import type { IListSuppliersParams } from './suppliers.service'

export const suppliersKeys = {
  all: ['suppliers'] as const,
  lists: () => [...suppliersKeys.all, 'list'] as const,
  list: (params: IListSuppliersParams) => [...suppliersKeys.lists(), params] as const,
  details: () => [...suppliersKeys.all, 'detail'] as const,
  detail: (id: string) => [...suppliersKeys.details(), id] as const,
  options: (search: string) => [...suppliersKeys.all, 'options', search] as const,
  stats: (id: string) => [...suppliersKeys.all, 'stats', id] as const,
  purchases: (id: string) => [...suppliersKeys.all, 'purchases', id] as const,
  suppliedProducts: (id: string) => [...suppliersKeys.all, 'products', id] as const,
  history: (id: string) => [...suppliersKeys.all, 'history', id] as const,
}
