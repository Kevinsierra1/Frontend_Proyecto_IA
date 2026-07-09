import { useMutation, useQueryClient } from '@tanstack/react-query'

import { purchasesService } from '@/modules/purchases/services/purchases.service'
import { purchasesKeys } from '@/modules/purchases/services/purchases.keys'
import { notify } from '@/shared/utils/notify'

export function useApproveOrder() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => purchasesService.approveOrder(id),
    onSuccess: async (_data, id) => {
      await queryClient.invalidateQueries({ queryKey: ['purchases', 'orders'] })
      await queryClient.invalidateQueries({ queryKey: purchasesKeys.order(id) })
      notify.success('Orden aprobada correctamente.')
    },
  })
}

export function useCancelOrder() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => purchasesService.cancelOrder(id),
    onSuccess: async (_data, id) => {
      await queryClient.invalidateQueries({ queryKey: ['purchases', 'orders'] })
      await queryClient.invalidateQueries({ queryKey: purchasesKeys.order(id) })
      notify.success('Orden cancelada.')
    },
  })
}
