import { useQuery } from '@tanstack/react-query'

import { inventoryService, type TListLocationsParams } from '@/modules/inventory/services/inventory.service'
import { inventoryKeys } from '@/modules/inventory/services/inventory.keys'

export function useLocations(params: TListLocationsParams) {
  return useQuery({
    queryKey: inventoryKeys.locations(params),
    queryFn: () => inventoryService.listLocations(params),
  })
}
