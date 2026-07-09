import { useQuery } from '@tanstack/react-query'

import { suppliersService } from '@/modules/suppliers/services/suppliers.service'
import { suppliersKeys } from '@/modules/suppliers/services/suppliers.keys'

export function useSupplier(id: string | undefined) {
  return useQuery({
    queryKey: suppliersKeys.detail(id ?? ''),
    queryFn: () => suppliersService.getById(id ?? ''),
    enabled: Boolean(id),
  })
}
