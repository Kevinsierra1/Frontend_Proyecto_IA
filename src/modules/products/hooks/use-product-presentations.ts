import { useQuery } from '@tanstack/react-query'

import { productService } from '@/modules/products/services/product.service'
import { productKeys } from '@/modules/products/services/product.keys'

export function useProductPresentations(productId: string | undefined) {
  return useQuery({
    queryKey: productKeys.presentations(productId ?? ''),
    queryFn: () => productService.getPresentations(productId ?? ''),
    enabled: Boolean(productId),
  })
}
