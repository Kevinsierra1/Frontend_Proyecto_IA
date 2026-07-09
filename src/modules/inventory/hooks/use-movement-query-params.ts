import { useSearchParams } from 'react-router'

import { DEFAULT_INVENTORY_PAGE_SIZE } from '@/modules/inventory/constants/inventory.constants'
import type { TListMovementsParams } from '@/modules/inventory/services/inventory.service'
import type { EMovementType, IMovementFilters } from '@/modules/inventory/types/inventory.types'

/** Shared by the Movimientos and Kardex pages — both filter on the same fields. */
export function useMovementQueryParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const params: TListMovementsParams = {
    page: Number(searchParams.get('page') ?? '1'),
    pageSize: Number(searchParams.get('pageSize') ?? String(DEFAULT_INVENTORY_PAGE_SIZE)),
    productId: searchParams.get('productId'),
    lotId: searchParams.get('lotId'),
    type: (searchParams.get('type') as EMovementType | null) ?? null,
    dateFrom: searchParams.get('dateFrom'),
    dateTo: searchParams.get('dateTo'),
  }

  const setParams = (patch: Partial<IMovementFilters> & { page?: number; pageSize?: number }) => {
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
