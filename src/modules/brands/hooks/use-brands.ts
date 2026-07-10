import { useQuery } from '@tanstack/react-query'

import { brandsService } from '@/modules/brands/services/brands.service'
import { brandsKeys } from '@/modules/brands/services/brands.keys'

export function useBrands() {
  return useQuery({
    queryKey: brandsKeys.lists(),
    queryFn: () => brandsService.list(),
  })
}
