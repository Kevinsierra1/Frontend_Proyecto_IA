export const EAuditResult = {
  SUCCESS: 'success',
  FAILURE: 'failure',
} as const
export type EAuditResult = (typeof EAuditResult)[keyof typeof EAuditResult]

export interface IAuditLogEntry {
  id: string
  createdAt: string
  userName: string
  module: string
  action: string
  result: EAuditResult
  detail: string | null
}

export interface IAuditLogFilters {
  search: string
  userId: string | null
  module: string | null
  result: EAuditResult | null
  dateFrom: string | null
  dateTo: string | null
}
