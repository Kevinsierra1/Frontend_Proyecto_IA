import { useQuery } from '@tanstack/react-query'

import { taxesService } from '@/modules/taxes/services/taxes.service'
import { taxesKeys } from '@/modules/taxes/services/taxes.keys'

export function useTaxes() {
  return useQuery({
    queryKey: taxesKeys.lists(),
    queryFn: () => taxesService.list(),
  })
}
