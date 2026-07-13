import { useQuery } from '@tanstack/react-query'

import { productService } from '@/modules/products/services/product.service'
import { productKeys } from '@/modules/products/services/product.keys'

export function useProductImages(productId: string | undefined) {
  return useQuery({
    queryKey: productKeys.images(productId ?? ''),
    queryFn: () => productService.getImages(productId ?? ''),
    enabled: Boolean(productId),
  })
}
