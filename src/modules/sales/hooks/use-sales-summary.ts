import { useQuery } from '@tanstack/react-query'

import { salesService } from '@/modules/sales/services/sales.service'
import { salesKeys } from '@/modules/sales/services/sales.keys'

export function useSalesSummary() {
  return useQuery({
    queryKey: salesKeys.summary,
    queryFn: () => salesService.getSummary(),
  })
}

export function useSalesHourlyChart() {
  return useQuery({
    queryKey: salesKeys.hourlyChart,
    queryFn: () => salesService.getHourlyChart(),
  })
}
