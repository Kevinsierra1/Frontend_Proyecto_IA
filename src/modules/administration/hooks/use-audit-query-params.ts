import { useSearchParams } from 'react-router'

import { DEFAULT_ADMIN_PAGE_SIZE } from '@/modules/administration/constants/admin.constants'
import type { IListAuditLogParams } from '@/modules/administration/services/audit.service'
import type { EAuditResult } from '@/modules/administration/types/audit.types'

export function useAuditQueryParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const params: IListAuditLogParams = {
    page: Number(searchParams.get('page') ?? '1'),
    pageSize: Number(searchParams.get('pageSize') ?? String(DEFAULT_ADMIN_PAGE_SIZE)),
    search: searchParams.get('search') ?? '',
    userId: searchParams.get('userId'),
    module: searchParams.get('module'),
    result: (searchParams.get('result') as EAuditResult | null) ?? null,
    dateFrom: searchParams.get('dateFrom'),
    dateTo: searchParams.get('dateTo'),
  }

  const setParams = (patch: Partial<IListAuditLogParams>) => {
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
