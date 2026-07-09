import { useQuery } from '@tanstack/react-query'

import { salesService } from '@/modules/sales/services/sales.service'
import { salesKeys } from '@/modules/sales/services/sales.keys'

export function usePOSProducts(search: string) {
  return useQuery({
    queryKey: salesKeys.posProducts(search),
    queryFn: () => salesService.searchPOSProducts(search),
  })
}

export function useCustomerOptions(search: string) {
  return useQuery({
    queryKey: salesKeys.customerOptions(search),
    queryFn: () => salesService.searchCustomers(search),
  })
}
