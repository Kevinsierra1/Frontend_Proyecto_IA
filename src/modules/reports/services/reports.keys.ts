import type { IGetReportParams } from './reports.service'

export const reportsKeys = {
  all: ['reports'] as const,
  report: (params: IGetReportParams) => [...reportsKeys.all, params] as const,
}
