import { useMutation, useQueryClient } from '@tanstack/react-query'

import { productService } from '@/modules/products/services/product.service'
import { productKeys } from '@/modules/products/services/product.keys'
import { notify } from '@/shared/utils/notify'

export function useRemovePresentation(productId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (presentationId: string) => productService.removePresentation(productId, presentationId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: productKeys.presentations(productId) })
      notify.success('Presentación eliminada.')
    },
  })
}
