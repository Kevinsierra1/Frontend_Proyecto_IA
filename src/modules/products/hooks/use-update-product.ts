import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { productService } from '@/modules/products/services/product.service'
import { productKeys } from '@/modules/products/services/product.keys'
import type { TProductFormValues } from '@/modules/products/schemas/product.schema'
import { notify } from '@/shared/utils/notify'

export function useUpdateProduct(id: string) {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (values: TProductFormValues) => productService.update(id, values),
    onSuccess: async (product) => {
      await queryClient.invalidateQueries({ queryKey: productKeys.lists() })
      queryClient.setQueryData(productKeys.detail(id), product)
      notify.success('Producto actualizado correctamente.')
      await navigate(`/catalog/products/${id}`)
    },
  })
}
