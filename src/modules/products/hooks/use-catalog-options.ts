import { useQuery } from '@tanstack/react-query'

import { catalogService } from '@/modules/products/services/catalog.service'
import { catalogKeys } from '@/modules/products/services/product.keys'

const REFERENCE_DATA_STALE_TIME = 5 * 60_000

export function useCategories() {
  return useQuery({
    queryKey: catalogKeys.categories,
    queryFn: () => catalogService.getCategories(),
    staleTime: REFERENCE_DATA_STALE_TIME,
  })
}

export function useBrands() {
  return useQuery({
    queryKey: catalogKeys.brands,
    queryFn: () => catalogService.getBrands(),
    staleTime: REFERENCE_DATA_STALE_TIME,
  })
}

export function usePresentations() {
  return useQuery({
    queryKey: catalogKeys.presentations,
    queryFn: () => catalogService.getPresentations(),
    staleTime: REFERENCE_DATA_STALE_TIME,
  })
}

export function useUnits() {
  return useQuery({
    queryKey: catalogKeys.units,
    queryFn: () => catalogService.getUnits(),
    staleTime: REFERENCE_DATA_STALE_TIME,
  })
}
