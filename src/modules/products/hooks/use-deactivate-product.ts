import { useMutation, useQueryClient } from '@tanstack/react-query'

import { productService } from '@/modules/products/services/product.service'
import { productKeys } from '@/modules/products/services/product.keys'
import { notify } from '@/shared/utils/notify'

export function useDeactivateProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => productService.deactivate(id),
    onSuccess: async (_data, id) => {
      await queryClient.invalidateQueries({ queryKey: productKeys.lists() })
      await queryClient.invalidateQueries({ queryKey: productKeys.detail(id) })
      notify.success('Producto desactivado.')
    },
  })
}
