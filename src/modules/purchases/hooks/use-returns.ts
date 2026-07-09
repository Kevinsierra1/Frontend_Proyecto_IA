import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { purchasesService, type TListReturnsParams } from '@/modules/purchases/services/purchases.service'
import { purchasesKeys } from '@/modules/purchases/services/purchases.keys'
import type { TReturnFormValues } from '@/modules/purchases/schemas/return.schema'
import { notify } from '@/shared/utils/notify'

export function useReturns(params: TListReturnsParams) {
  return useQuery({
    queryKey: purchasesKeys.returns(params),
    queryFn: () => purchasesService.listReturns(params),
  })
}

export function useCreateReturn() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: TReturnFormValues) => purchasesService.createReturn(values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['purchases'] })
      await queryClient.invalidateQueries({ queryKey: ['inventory'] })
      notify.success('Devolución registrada correctamente.')
    },
  })
}
