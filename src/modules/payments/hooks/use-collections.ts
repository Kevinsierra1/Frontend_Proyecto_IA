import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { collectionsService, type IListCollectionsParams } from '@/modules/payments/services/collections.service'
import { collectionsKeys } from '@/modules/payments/services/payments.keys'

export function useCollections(params: IListCollectionsParams) {
  return useQuery({
    queryKey: collectionsKeys.list(params),
    queryFn: () => collectionsService.list(params),
    placeholderData: keepPreviousData,
  })
}
