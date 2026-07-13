import { useMutation, useQueryClient } from '@tanstack/react-query'

import { productService } from '@/modules/products/services/product.service'
import { productKeys } from '@/modules/products/services/product.keys'
import type { TProductImageFormValues } from '@/modules/products/schemas/product-image.schema'
import { notify } from '@/shared/utils/notify'

export function useCreateProductImage(productId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: TProductImageFormValues) => productService.createImage(productId, values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: productKeys.images(productId) })
      notify.success('Foto agregada correctamente.')
    },
  })
}
