import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { purchasesService, type TListOrdersParams } from '@/modules/purchases/services/purchases.service'
import { purchasesKeys } from '@/modules/purchases/services/purchases.keys'

export function useOrders(params: TListOrdersParams) {
  return useQuery({
    queryKey: purchasesKeys.orders(params),
    queryFn: () => purchasesService.listOrders(params),
    placeholderData: keepPreviousData,
  })
}
