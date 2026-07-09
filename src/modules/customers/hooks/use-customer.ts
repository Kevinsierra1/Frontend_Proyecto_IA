import { useQuery } from '@tanstack/react-query'

import { customersService } from '@/modules/customers/services/customers.service'
import { customersKeys } from '@/modules/customers/services/customers.keys'

export function useCustomer(id: string | undefined) {
  return useQuery({
    queryKey: customersKeys.detail(id ?? ''),
    queryFn: () => customersService.getById(id ?? ''),
    enabled: Boolean(id),
  })
}
