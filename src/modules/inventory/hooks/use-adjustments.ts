import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { inventoryService, type TListAdjustmentsParams } from '@/modules/inventory/services/inventory.service'
import { inventoryKeys } from '@/modules/inventory/services/inventory.keys'
import type { TAdjustmentFormValues } from '@/modules/inventory/schemas/adjustment.schema'
import { notify } from '@/shared/utils/notify'

export function useAdjustments(params: TListAdjustmentsParams) {
  return useQuery({
    queryKey: inventoryKeys.adjustments(params),
    queryFn: () => inventoryService.listAdjustments(params),
  })
}

export function useCreateAdjustment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: TAdjustmentFormValues) => inventoryService.createAdjustment(values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['inventory'] })
      notify.success('Ajuste registrado correctamente.')
    },
  })
}
