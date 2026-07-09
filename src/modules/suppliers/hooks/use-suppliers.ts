import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { suppliersService, type IListSuppliersParams } from '@/modules/suppliers/services/suppliers.service'
import { suppliersKeys } from '@/modules/suppliers/services/suppliers.keys'

export function useSuppliers(params: IListSuppliersParams) {
  return useQuery({
    queryKey: suppliersKeys.list(params),
    queryFn: () => suppliersService.list(params),
    placeholderData: keepPreviousData,
  })
}
