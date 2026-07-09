import { useSearchParams } from 'react-router'

import { DEFAULT_ADMIN_PAGE_SIZE } from '@/modules/administration/constants/admin.constants'
import type { IListRolesParams } from '@/modules/administration/services/roles.service'
import type { ERoleStatus } from '@/modules/administration/types/role.types'

export function useRoleQueryParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const params: IListRolesParams = {
    page: Number(searchParams.get('page') ?? '1'),
    pageSize: Number(searchParams.get('pageSize') ?? String(DEFAULT_ADMIN_PAGE_SIZE)),
    search: searchParams.get('search') ?? '',
    status: (searchParams.get('status') as ERoleStatus | null) ?? null,
  }

  const setParams = (patch: Partial<IListRolesParams>) => {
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
