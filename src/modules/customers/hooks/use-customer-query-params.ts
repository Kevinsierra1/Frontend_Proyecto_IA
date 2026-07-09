import { useSearchParams } from 'react-router'

import { DEFAULT_CUSTOMERS_PAGE_SIZE } from '@/modules/customers/constants/customer.constants'
import type { IListCustomersParams } from '@/modules/customers/services/customers.service'
import type { ECustomerStatus } from '@/modules/customers/types/customer.types'

/**
 * Reads/writes the customers list filters, search and pagination to the URL
 * query string, so filters and page are never lost when the user navigates
 * to a customer's detail page and back.
 */
export function useCustomerQueryParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const params: IListCustomersParams = {
    page: Number(searchParams.get('page') ?? '1'),
    pageSize: Number(searchParams.get('pageSize') ?? String(DEFAULT_CUSTOMERS_PAGE_SIZE)),
    search: searchParams.get('search') ?? '',
    city: searchParams.get('city'),
    status: (searchParams.get('status') as ECustomerStatus | null) ?? null,
    isFrequent: searchParams.has('isFrequent') ? searchParams.get('isFrequent') === 'true' : null,
    registeredFrom: searchParams.get('registeredFrom'),
    registeredTo: searchParams.get('registeredTo'),
  }

  const setParams = (patch: Partial<IListCustomersParams>) => {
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
