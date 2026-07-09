import { useQuery } from '@tanstack/react-query'

import { productService } from '@/modules/products/services/product.service'
import { productKeys } from '@/modules/products/services/product.keys'

export function useProductHistory(id: string | undefined) {
  return useQuery({
    queryKey: productKeys.history(id ?? ''),
    queryFn: () => productService.getHistory(id ?? ''),
    enabled: Boolean(id),
  })
}
