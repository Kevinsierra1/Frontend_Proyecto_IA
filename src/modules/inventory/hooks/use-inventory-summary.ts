import { useQuery } from '@tanstack/react-query'

import { inventoryService } from '@/modules/inventory/services/inventory.service'
import { inventoryKeys } from '@/modules/inventory/services/inventory.keys'

export function useInventorySummary() {
  return useQuery({
    queryKey: inventoryKeys.summary,
    queryFn: () => inventoryService.getSummary(),
  })
}

export function useMovementChart() {
  return useQuery({
    queryKey: inventoryKeys.movementChart,
    queryFn: () => inventoryService.getMovementChart(),
  })
}
