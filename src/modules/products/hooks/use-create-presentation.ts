import { useMutation, useQueryClient } from '@tanstack/react-query'

import { productService } from '@/modules/products/services/product.service'
import { productKeys } from '@/modules/products/services/product.keys'
import type { TPresentationFormValues } from '@/modules/products/schemas/presentation.schema'
import { notify } from '@/shared/utils/notify'

export function useCreatePresentation(productId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: TPresentationFormValues) => productService.createPresentation(productId, values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: productKeys.presentations(productId) })
      notify.success('Presentación agregada correctamente.')
    },
  })
}
