import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { salesService, type TListSalesParams } from '@/modules/sales/services/sales.service'
import { salesKeys } from '@/modules/sales/services/sales.keys'

export function useSales(params: TListSalesParams) {
  return useQuery({
    queryKey: salesKeys.list(params),
    queryFn: () => salesService.listSales(params),
    placeholderData: keepPreviousData,
  })
}
