import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { storefrontService } from '@/modules/storefront/services/storefront.service'
import { storefrontKeys } from '@/modules/storefront/services/storefront.keys'

export function useMyOrders(page: number, pageSize: number, enabled = true) {
  return useQuery({
    queryKey: storefrontKeys.myOrders(page, pageSize),
    queryFn: () => storefrontService.getMyOrders(page, pageSize),
    placeholderData: keepPreviousData,
    enabled,
  })
}
