import { useQuery } from '@tanstack/react-query'

import { customersService } from '@/modules/customers/services/customers.service'
import { customersKeys } from '@/modules/customers/services/customers.keys'

export function useCustomerOptions(search: string) {
  return useQuery({
    queryKey: customersKeys.options(search),
    queryFn: () => customersService.searchOptions(search),
  })
}
