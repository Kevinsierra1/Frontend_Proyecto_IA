import { useSearchParams } from 'react-router'

import { DEFAULT_INVENTORY_PAGE_SIZE } from '@/modules/inventory/constants/inventory.constants'
import type { TListStockParams } from '@/modules/inventory/services/inventory.service'
import type { EStockStatus, IStockFilters } from '@/modules/inventory/types/inventory.types'

export function useStockQueryParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const params: TListStockParams = {
    page: Number(searchParams.get('page') ?? '1'),
    pageSize: Number(searchParams.get('pageSize') ?? String(DEFAULT_INVENTORY_PAGE_SIZE)),
    search: searchParams.get('search') ?? '',
    categoryId: searchParams.get('categoryId'),
    brandId: searchParams.get('brandId'),
    locationId: searchParams.get('locationId'),
    status: (searchParams.get('status') as EStockStatus | null) ?? null,
    expiringSoon: searchParams.get('expiringSoon') === 'true',
  }

  const setParams = (patch: Partial<IStockFilters> & { page?: number; pageSize?: number }) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous)
      for (const [key, value] of Object.entries(patch)) {
        if (value === null || value === undefined || value === '' || value === false) {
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
