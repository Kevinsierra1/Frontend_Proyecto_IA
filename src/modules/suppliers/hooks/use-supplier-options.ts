import { useQuery } from '@tanstack/react-query'

import { suppliersService } from '@/modules/suppliers/services/suppliers.service'
import { suppliersKeys } from '@/modules/suppliers/services/suppliers.keys'

export function useSupplierOptions(search: string) {
  return useQuery({
    queryKey: suppliersKeys.options(search),
    queryFn: () => suppliersService.searchOptions(search),
  })
}
