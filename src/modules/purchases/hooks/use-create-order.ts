import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { purchasesService } from '@/modules/purchases/services/purchases.service'
import type { TPurchaseOrderFormValues } from '@/modules/purchases/schemas/purchase-order.schema'
import { notify } from '@/shared/utils/notify'

export function useCreateOrder() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (values: TPurchaseOrderFormValues) => purchasesService.createOrder(values),
    onSuccess: async (order) => {
      await queryClient.invalidateQueries({ queryKey: ['purchases', 'orders'] })
      notify.success('Orden de compra creada correctamente.')
      await navigate(`/purchases/orders/${order.id}`)
    },
  })
}
