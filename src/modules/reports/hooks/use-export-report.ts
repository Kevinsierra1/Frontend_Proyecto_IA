import { useMutation } from '@tanstack/react-query'

import { reportsService, type IGetReportParams } from '@/modules/reports/services/reports.service'
import { downloadBlob } from '@/utils/download-blob'

export function useExportReport() {
  return useMutation({
    mutationFn: (params: IGetReportParams) => reportsService.export(params),
    onSuccess: (blob, params) => {
      downloadBlob(blob, `reporte-${params.type}-${new Date().toISOString().slice(0, 10)}.xlsx`)
    },
  })
}
