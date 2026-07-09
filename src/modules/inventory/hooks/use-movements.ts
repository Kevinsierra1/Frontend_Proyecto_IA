import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { inventoryService, type TListMovementsParams } from '@/modules/inventory/services/inventory.service'
import { inventoryKeys } from '@/modules/inventory/services/inventory.keys'

export function useMovements(params: TListMovementsParams) {
  return useQuery({
    queryKey: inventoryKeys.movements(params),
    queryFn: () => inventoryService.listMovements(params),
    placeholderData: keepPreviousData,
  })
}

export function useKardex(params: TListMovementsParams) {
  return useQuery({
    queryKey: inventoryKeys.kardex(params),
    queryFn: () => inventoryService.listKardex(params),
    placeholderData: keepPreviousData,
  })
}
