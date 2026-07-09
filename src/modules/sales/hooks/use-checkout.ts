import { useMutation, useQueryClient } from '@tanstack/react-query'

import { salesService } from '@/modules/sales/services/sales.service'
import type { ICheckoutPayload } from '@/modules/sales/types/sale.types'
import { notify } from '@/shared/utils/notify'

export function useCheckout() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: ICheckoutPayload) => salesService.checkout(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['sales'] })
      await queryClient.invalidateQueries({ queryKey: ['inventory'] })
    },
    meta: { silent: true },
  })
}

export function useSuspendSale() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: ICheckoutPayload) => salesService.suspendSale(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['sales', 'suspended'] })
      notify.success('Venta suspendida correctamente.')
    },
  })
}
