import { useQuery } from '@tanstack/react-query'

import { purchasesService } from '@/modules/purchases/services/purchases.service'
import { purchasesKeys } from '@/modules/purchases/services/purchases.keys'

export function usePurchaseSummary() {
  return useQuery({
    queryKey: purchasesKeys.summary,
    queryFn: () => purchasesService.getSummary(),
  })
}

export function usePurchaseMonthlyChart() {
  return useQuery({
    queryKey: purchasesKeys.monthlyChart,
    queryFn: () => purchasesService.getMonthlyChart(),
  })
}
