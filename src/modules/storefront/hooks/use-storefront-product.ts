import { useQuery } from '@tanstack/react-query'

import { storefrontService } from '@/modules/storefront/services/storefront.service'
import { storefrontKeys } from '@/modules/storefront/services/storefront.keys'

export function useStorefrontProduct(id: string | undefined) {
  return useQuery({
    queryKey: storefrontKeys.product(id ?? ''),
    queryFn: () => storefrontService.getProduct(id!),
    enabled: Boolean(id),
  })
}
