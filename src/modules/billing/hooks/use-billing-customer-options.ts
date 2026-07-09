import { useQuery } from '@tanstack/react-query'

import { billingOptionsService } from '@/modules/billing/services/billing-options.service'

export function useBillingCustomerOptions(search: string) {
  return useQuery({
    queryKey: ['billing', 'customer-options', search] as const,
    queryFn: () => billingOptionsService.searchCustomers(search),
  })
}
