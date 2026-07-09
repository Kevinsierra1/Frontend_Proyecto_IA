import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { reportsService, type IGetReportParams } from '@/modules/reports/services/reports.service'
import { reportsKeys } from '@/modules/reports/services/reports.keys'

export function useReport(params: IGetReportParams) {
  return useQuery({
    queryKey: reportsKeys.report(params),
    queryFn: () => reportsService.getReport(params),
    placeholderData: keepPreviousData,
  })
}
