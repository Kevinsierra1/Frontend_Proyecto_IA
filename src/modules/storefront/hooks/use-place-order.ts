import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { storefrontService } from '@/modules/storefront/services/storefront.service'
import { useCartStore } from '@/shared/store/cart.store'
import type { IPlaceOrderPayload } from '@/modules/storefront/types/storefront.types'

export function usePlaceOrder() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const clearCart = useCartStore((state) => state.clear)

  return useMutation({
    mutationFn: (payload: IPlaceOrderPayload) => storefrontService.placeOrder(payload),
    onSuccess: (order) => {
      clearCart()
      void queryClient.invalidateQueries({ queryKey: ['storefront', 'orders'] })
      void navigate('/tienda/pedidos/confirmacion', { replace: true, state: { order } })
    },
  })
}
