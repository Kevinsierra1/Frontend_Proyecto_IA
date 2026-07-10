import { useQuery } from '@tanstack/react-query'

import { storefrontService } from '@/modules/storefront/services/storefront.service'
import { storefrontKeys } from '@/modules/storefront/services/storefront.keys'

export function useStorefrontCategories() {
  return useQuery({
    queryKey: storefrontKeys.categories,
    queryFn: () => storefrontService.listCategories(),
  })
}
