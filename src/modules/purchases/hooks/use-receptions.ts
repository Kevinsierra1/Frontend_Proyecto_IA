import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { purchasesService, type TListReceptionsParams } from '@/modules/purchases/services/purchases.service'
import { purchasesKeys } from '@/modules/purchases/services/purchases.keys'
import type { TReceptionFormValues } from '@/modules/purchases/schemas/reception.schema'
import { notify } from '@/shared/utils/notify'

export function useReceptions(params: TListReceptionsParams) {
  return useQuery({
    queryKey: purchasesKeys.receptions(params),
    queryFn: () => purchasesService.listReceptions(params),
  })
}

export function useCreateReception() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: TReceptionFormValues) => purchasesService.createReception(values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['purchases'] })
      await queryClient.invalidateQueries({ queryKey: ['inventory'] })
      notify.success('Recepción registrada correctamente.')
    },
  })
}
