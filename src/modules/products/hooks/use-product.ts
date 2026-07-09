import { useQuery } from '@tanstack/react-query'

import { productService } from '@/modules/products/services/product.service'
import { productKeys } from '@/modules/products/services/product.keys'

export function useProduct(id: string | undefined) {
  return useQuery({
    queryKey: productKeys.detail(id ?? ''),
    queryFn: () => productService.getById(id ?? ''),
    enabled: Boolean(id),
  })
}
