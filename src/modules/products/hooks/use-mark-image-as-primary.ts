import { useMutation, useQueryClient } from '@tanstack/react-query'

import { productService } from '@/modules/products/services/product.service'
import { productKeys } from '@/modules/products/services/product.keys'
import { notify } from '@/shared/utils/notify'

export function useMarkImageAsPrimary(productId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (imageId: string) => productService.markImageAsPrimary(productId, imageId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: productKeys.images(productId) })
      notify.success('Foto principal actualizada.')
    },
  })
}
