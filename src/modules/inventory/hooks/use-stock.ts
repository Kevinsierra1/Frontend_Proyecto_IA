import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { inventoryService, type TListStockParams } from '@/modules/inventory/services/inventory.service'
import { inventoryKeys } from '@/modules/inventory/services/inventory.keys'

export function useStock(params: TListStockParams) {
  return useQuery({
    queryKey: inventoryKeys.stock(params),
    queryFn: () => inventoryService.listStock(params),
    placeholderData: keepPreviousData,
  })
}
