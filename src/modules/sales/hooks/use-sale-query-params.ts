import { useSearchParams } from 'react-router'

import { DEFAULT_SALES_PAGE_SIZE } from '@/modules/sales/constants/sale.constants'
import type { TListSalesParams } from '@/modules/sales/services/sales.service'
import type { EPaymentMethod, ESaleStatus, ISaleFilters } from '@/modules/sales/types/sale.types'

export function useSaleQueryParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const params: TListSalesParams = {
    page: Number(searchParams.get('page') ?? '1'),
    pageSize: Number(searchParams.get('pageSize') ?? String(DEFAULT_SALES_PAGE_SIZE)),
    search: searchParams.get('search') ?? '',
    dateFrom: searchParams.get('dateFrom'),
    dateTo: searchParams.get('dateTo'),
    customerId: searchParams.get('customerId'),
    cashierId: searchParams.get('cashierId'),
    status: (searchParams.get('status') as ESaleStatus | null) ?? null,
    paymentMethod: (searchParams.get('paymentMethod') as EPaymentMethod | null) ?? null,
  }

  const setParams = (patch: Partial<ISaleFilters> & { page?: number; pageSize?: number }) => {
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
