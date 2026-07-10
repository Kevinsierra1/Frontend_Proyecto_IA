import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { storefrontService } from '@/modules/storefront/services/storefront.service'
import { storefrontKeys } from '@/modules/storefront/services/storefront.keys'

export function useStorefrontProducts(search?: string) {
  return useQuery({
    queryKey: storefrontKeys.products(search),
    queryFn: () => storefrontService.listProducts(search),
    placeholderData: keepPreviousData,
  })
}
