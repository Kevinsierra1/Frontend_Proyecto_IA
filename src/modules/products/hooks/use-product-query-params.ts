import { useSearchParams } from 'react-router'

import { DEFAULT_PRODUCT_PAGE_SIZE } from '@/modules/products/constants/product.constants'
import type { IListProductsParams } from '@/modules/products/services/product.service'
import type { EProductStatus, IProductFilters } from '@/modules/products/types/product.types'

/**
 * Reads/writes the products list filters, search, sort and pagination to
 * the URL query string, so filters and page are never lost when the user
 * navigates to a product's detail page and back (FDS-003 §10).
 */
export function useProductQueryParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const params: IListProductsParams = {
    page: Number(searchParams.get('page') ?? '1'),
    pageSize: Number(searchParams.get('pageSize') ?? String(DEFAULT_PRODUCT_PAGE_SIZE)),
    search: searchParams.get('search') ?? '',
    categoryId: searchParams.get('categoryId'),
    brandId: searchParams.get('brandId'),
    status: (searchParams.get('status') as EProductStatus | null) ?? null,
    stock: (searchParams.get('stock') as IProductFilters['stock'] | null) ?? 'all',
    sortBy: searchParams.get('sortBy') ?? undefined,
    sortDir: (searchParams.get('sortDir') as 'asc' | 'desc' | null) ?? undefined,
  }

  const setParams = (patch: Partial<IListProductsParams>) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous)

      for (const [key, value] of Object.entries(patch)) {
        if (value === null || value === undefined || value === '') {
          next.delete(key)
        } else {
          next.set(key, String(value))
        }
      }

      if (!('page' in patch)) {
        next.set('page', '1')
      }

      return next
    })
  }

  return { params, setParams }
}
