import { useQuery } from '@tanstack/react-query'

import { unitsService } from '@/modules/units/services/units.service'
import { unitsKeys } from '@/modules/units/services/units.keys'

export function useUnits() {
  return useQuery({
    queryKey: unitsKeys.lists(),
    queryFn: () => unitsService.list(),
  })
}
