import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { productService } from '@/modules/products/services/product.service'
import { productKeys } from '@/modules/products/services/product.keys'
import { notify } from '@/shared/utils/notify'

export function useDuplicateProduct() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (id: string) => productService.duplicate(id),
    onSuccess: async (product) => {
      await queryClient.invalidateQueries({ queryKey: productKeys.lists() })
      notify.success('Producto duplicado correctamente.')
      await navigate(`/catalog/products/${product.id}/edit`)
    },
  })
}
