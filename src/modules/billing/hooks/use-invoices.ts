import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { invoicesService, type IListInvoicesParams } from '@/modules/billing/services/invoices.service'
import { invoicesKeys } from '@/modules/billing/services/billing.keys'

export function useInvoices(params: IListInvoicesParams) {
  return useQuery({
    queryKey: invoicesKeys.list(params),
    queryFn: () => invoicesService.list(params),
    placeholderData: keepPreviousData,
  })
}
