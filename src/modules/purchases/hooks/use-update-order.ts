import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { purchasesService } from '@/modules/purchases/services/purchases.service'
import { purchasesKeys } from '@/modules/purchases/services/purchases.keys'
import type { TPurchaseOrderFormValues } from '@/modules/purchases/schemas/purchase-order.schema'
import { notify } from '@/shared/utils/notify'

export function useUpdateOrder(id: string) {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (values: TPurchaseOrderFormValues) => purchasesService.updateOrder(id, values),
    onSuccess: async (order) => {
      await queryClient.invalidateQueries({ queryKey: ['purchases', 'orders'] })
      queryClient.setQueryData(purchasesKeys.order(id), order)
      notify.success('Orden de compra actualizada correctamente.')
      await navigate(`/purchases/orders/${id}`)
    },
  })
}
