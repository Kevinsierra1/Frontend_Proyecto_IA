import { useMutation, useQueryClient } from '@tanstack/react-query'

import { productService } from '@/modules/products/services/product.service'
import { productKeys } from '@/modules/products/services/product.keys'

export function useImportProducts() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (file: File) => productService.import(file),
    onSuccess: async (result) => {
      if (result.successCount > 0) {
        await queryClient.invalidateQueries({ queryKey: productKeys.lists() })
      }
    },
    meta: {
      silent: true,
    },
  })
}
