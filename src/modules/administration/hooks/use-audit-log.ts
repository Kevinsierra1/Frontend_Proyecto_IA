import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { auditService, type IListAuditLogParams } from '@/modules/administration/services/audit.service'
import { auditKeys } from '@/modules/administration/services/admin.keys'

export function useAuditLog(params: IListAuditLogParams) {
  return useQuery({
    queryKey: auditKeys.list(params),
    queryFn: () => auditService.list(params),
    placeholderData: keepPreviousData,
  })
}
