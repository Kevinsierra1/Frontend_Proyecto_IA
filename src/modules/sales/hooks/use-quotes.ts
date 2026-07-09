import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { quotesService, type TListQuotesParams } from '@/modules/sales/services/quotes.service'
import { quotesKeys } from '@/modules/sales/services/sales.keys'

export function useQuotes(params: TListQuotesParams) {
  return useQuery({
    queryKey: quotesKeys.list(params),
    queryFn: () => quotesService.list(params),
    placeholderData: keepPreviousData,
  })
}
