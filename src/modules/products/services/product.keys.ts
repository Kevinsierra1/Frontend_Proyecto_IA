import type { IListProductsParams } from './product.service'

export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (params: IListProductsParams) => [...productKeys.lists(), params] as const,
  details: () => [...productKeys.all, 'detail'] as const,
  detail: (id: string) => [...productKeys.details(), id] as const,
  history: (id: string) => [...productKeys.all, 'history', id] as const,
  summary: (id: string) => [...productKeys.all, 'summary', id] as const,
  presentations: (productId: string) => [...productKeys.all, 'presentations', productId] as const,
  images: (productId: string) => [...productKeys.all, 'images', productId] as const,
}

export const catalogKeys = {
  categories: ['catalog', 'categories'] as const,
  brands: ['catalog', 'brands'] as const,
  presentations: ['catalog', 'presentations'] as const,
  units: ['catalog', 'units'] as const,
}
