import { useSearchParams } from 'react-router'

import { DEFAULT_SUPPLIERS_PAGE_SIZE } from '@/modules/suppliers/constants/supplier.constants'
import type { IListSuppliersParams } from '@/modules/suppliers/services/suppliers.service'
import type { ESupplierStatus } from '@/modules/suppliers/types/supplier.types'

/**
 * Reads/writes the suppliers list filters, search and pagination to the URL
 * query string, so filters and page are never lost when the user navigates
 * to a supplier's detail page and back.
 */
export function useSupplierQueryParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const params: IListSuppliersParams = {
    page: Number(searchParams.get('page') ?? '1'),
    pageSize: Number(searchParams.get('pageSize') ?? String(DEFAULT_SUPPLIERS_PAGE_SIZE)),
    search: searchParams.get('search') ?? '',
    city: searchParams.get('city'),
    status: (searchParams.get('status') as ESupplierStatus | null) ?? null,
    registeredFrom: searchParams.get('registeredFrom'),
    registeredTo: searchParams.get('registeredTo'),
  }

  const setParams = (patch: Partial<IListSuppliersParams>) => {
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
