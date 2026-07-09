import { useSearchParams } from 'react-router'

import { DEFAULT_INVENTORY_PAGE_SIZE } from '@/modules/inventory/constants/inventory.constants'
import type { TListLotsParams } from '@/modules/inventory/services/inventory.service'

export function useLotsQueryParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const params: TListLotsParams = {
    page: Number(searchParams.get('page') ?? '1'),
    pageSize: Number(searchParams.get('pageSize') ?? String(DEFAULT_INVENTORY_PAGE_SIZE)),
    search: searchParams.get('search') ?? '',
    expiringOnly: searchParams.get('expiringOnly') === 'true',
  }

  const setParams = (patch: Partial<TListLotsParams>) => {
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
