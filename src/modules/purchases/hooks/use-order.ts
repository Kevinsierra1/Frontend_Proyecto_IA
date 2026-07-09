import { useQuery } from '@tanstack/react-query'

import { purchasesService } from '@/modules/purchases/services/purchases.service'
import { purchasesKeys } from '@/modules/purchases/services/purchases.keys'

export function useOrder(id: string | undefined) {
  return useQuery({
    queryKey: purchasesKeys.order(id ?? ''),
    queryFn: () => purchasesService.getOrderById(id ?? ''),
    enabled: Boolean(id),
  })
}

export function useOrderHistory(id: string | undefined) {
  return useQuery({
    queryKey: purchasesKeys.orderHistory(id ?? ''),
    queryFn: () => purchasesService.getOrderHistory(id ?? ''),
    enabled: Boolean(id),
  })
}
