import { useQuery } from '@tanstack/react-query'

import { inventoryService } from '@/modules/inventory/services/inventory.service'
import { inventoryKeys } from '@/modules/inventory/services/inventory.keys'

export function useProductOptions(search: string) {
  return useQuery({
    queryKey: inventoryKeys.productOptions(search),
    queryFn: () => inventoryService.searchProducts(search),
  })
}

export function useLotOptions(productId: string | null) {
  return useQuery({
    queryKey: inventoryKeys.lotOptions(productId ?? ''),
    queryFn: () => inventoryService.getLotOptions(productId ?? ''),
    enabled: Boolean(productId),
  })
}

export function useLocationOptions() {
  return useQuery({
    queryKey: inventoryKeys.locationOptions,
    queryFn: () => inventoryService.getLocationOptions(),
    staleTime: 5 * 60_000,
  })
}
