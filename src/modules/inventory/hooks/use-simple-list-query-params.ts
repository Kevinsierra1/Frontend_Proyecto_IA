import { useSearchParams } from 'react-router'

import { DEFAULT_INVENTORY_PAGE_SIZE } from '@/modules/inventory/constants/inventory.constants'

export interface SimpleListParams {
  page: number
  pageSize: number
  search: string
}

/** Shared by listings that only filter on `search` (Ajustes, Ubicaciones). */
export function useSimpleListQueryParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const params: SimpleListParams = {
    page: Number(searchParams.get('page') ?? '1'),
    pageSize: Number(searchParams.get('pageSize') ?? String(DEFAULT_INVENTORY_PAGE_SIZE)),
    search: searchParams.get('search') ?? '',
  }

  const setParams = (patch: Partial<SimpleListParams>) => {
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
