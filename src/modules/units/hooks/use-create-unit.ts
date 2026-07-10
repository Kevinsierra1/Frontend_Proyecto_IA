import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { unitsService } from '@/modules/units/services/units.service'
import { unitsKeys } from '@/modules/units/services/units.keys'
import { catalogKeys } from '@/modules/products/services/product.keys'
import type { TUnitFormValues } from '@/modules/units/schemas/unit.schema'
import { notify } from '@/shared/utils/notify'

export function useCreateUnit() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (values: TUnitFormValues) => unitsService.create(values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: unitsKeys.lists() })
      await queryClient.invalidateQueries({ queryKey: catalogKeys.units })
      notify.success('Unidad creada correctamente.')
      await navigate('/catalog/units')
    },
  })
}
