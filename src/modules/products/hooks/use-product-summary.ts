import { useQuery } from '@tanstack/react-query'

import { productService } from '@/modules/products/services/product.service'
import { productKeys } from '@/modules/products/services/product.keys'

export function useProductSummary(id: string | undefined) {
  return useQuery({
    queryKey: productKeys.summary(id ?? ''),
    queryFn: () => productService.getSummary(id ?? ''),
    enabled: Boolean(id),
  })
}
