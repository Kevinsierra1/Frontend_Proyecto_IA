import { http } from '@/services/http'
import type { IPaginatedResponse } from '@/types/api.types'
import type { IAuditLogEntry, IAuditLogFilters } from '@/modules/administration/types/audit.types'

export interface IListAuditLogParams extends IAuditLogFilters {
  page: number
  pageSize: number
}

export const auditService = {
  async list(params: IListAuditLogParams): Promise<IPaginatedResponse<IAuditLogEntry>> {
    const { data } = await http.get<IPaginatedResponse<IAuditLogEntry>>('/admin/audit', { params })
    return data
  },
}
