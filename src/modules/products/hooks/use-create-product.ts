import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { productService } from '@/modules/products/services/product.service'
import { productKeys } from '@/modules/products/services/product.keys'
import type { TProductFormValues } from '@/modules/products/schemas/product.schema'
import { notify } from '@/shared/utils/notify'

export function useCreateProduct() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (values: TProductFormValues) => productService.create(values),
    onSuccess: async (product) => {
      await queryClient.invalidateQueries({ queryKey: productKeys.lists() })
      notify.success('Producto creado correctamente.')
      await navigate(`/catalog/products/${product.id}`)
    },
  })
}
