import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { inventoryService, type TListLotsParams } from '@/modules/inventory/services/inventory.service'
import { inventoryKeys } from '@/modules/inventory/services/inventory.keys'

export function useLots(params: TListLotsParams) {
  return useQuery({
    queryKey: inventoryKeys.lots(params),
    queryFn: () => inventoryService.listLots(params),
    placeholderData: keepPreviousData,
  })
}
