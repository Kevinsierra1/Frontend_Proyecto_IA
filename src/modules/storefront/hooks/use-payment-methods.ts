import { useQuery } from '@tanstack/react-query'

import { storefrontService } from '@/modules/storefront/services/storefront.service'
import { storefrontKeys } from '@/modules/storefront/services/storefront.keys'

export function usePaymentMethods() {
  return useQuery({
    queryKey: storefrontKeys.paymentMethods,
    queryFn: () => storefrontService.listPaymentMethods(),
  })
}
