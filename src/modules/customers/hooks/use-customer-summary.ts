import { useQuery } from '@tanstack/react-query'

import { customersService } from '@/modules/customers/services/customers.service'
import { customersKeys } from '@/modules/customers/services/customers.keys'

export function useCustomerSummary() {
  return useQuery({
    queryKey: customersKeys.summary,
    queryFn: () => customersService.getSummary(),
  })
}
