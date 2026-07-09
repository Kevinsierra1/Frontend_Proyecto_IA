import { useSearchParams } from 'react-router'

import { DEFAULT_BILLING_PAGE_SIZE } from '@/modules/billing/constants/billing.constants'
import type { IListInvoicesParams } from '@/modules/billing/services/invoices.service'
import type { EInvoiceStatus } from '@/modules/billing/types/invoice.types'

export function useInvoiceQueryParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const params: IListInvoicesParams = {
    page: Number(searchParams.get('page') ?? '1'),
    pageSize: Number(searchParams.get('pageSize') ?? String(DEFAULT_BILLING_PAGE_SIZE)),
    search: searchParams.get('search') ?? '',
    customerId: searchParams.get('customerId'),
    status: (searchParams.get('status') as EInvoiceStatus | null) ?? null,
    dateFrom: searchParams.get('dateFrom'),
    dateTo: searchParams.get('dateTo'),
  }

  const setParams = (patch: Partial<IListInvoicesParams>) => {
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
