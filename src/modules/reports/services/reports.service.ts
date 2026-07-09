import { http } from '@/services/http'
import type { EReportType, IReportFilters, IReportResult } from '@/modules/reports/types/report.types'

export interface IGetReportParams extends IReportFilters {
  type: EReportType
}

export const reportsService = {
  async getReport(params: IGetReportParams): Promise<IReportResult> {
    const { data } = await http.get<IReportResult>('/reports', { params })
    return data
  },

  async export(params: IGetReportParams): Promise<Blob> {
    const { data } = await http.get<Blob>('/reports/export', { params, responseType: 'blob' })
    return data
  },
}
