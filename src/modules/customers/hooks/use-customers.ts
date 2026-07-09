import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { customersService, type IListCustomersParams } from '@/modules/customers/services/customers.service'
import { customersKeys } from '@/modules/customers/services/customers.keys'

export function useCustomers(params: IListCustomersParams) {
  return useQuery({
    queryKey: customersKeys.list(params),
    queryFn: () => customersService.list(params),
    placeholderData: keepPreviousData,
  })
}
