import { useSearchParams } from 'react-router'

import { DEFAULT_SALES_PAGE_SIZE } from '@/modules/sales/constants/sale.constants'
import type { TListQuotesParams } from '@/modules/sales/services/quotes.service'
import type { EQuoteStatus, IQuoteFilters } from '@/modules/sales/types/quote.types'

export function useQuoteQueryParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const params: TListQuotesParams = {
    page: Number(searchParams.get('page') ?? '1'),
    pageSize: Number(searchParams.get('pageSize') ?? String(DEFAULT_SALES_PAGE_SIZE)),
    search: searchParams.get('search') ?? '',
    status: (searchParams.get('status') as EQuoteStatus | null) ?? null,
  }

  const setParams = (patch: Partial<IQuoteFilters> & { page?: number; pageSize?: number }) => {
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
