import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { productService, type IListProductsParams } from '@/modules/products/services/product.service'
import { productKeys } from '@/modules/products/services/product.keys'

export function useProducts(params: IListProductsParams) {
  return useQuery({
    queryKey: productKeys.list(params),
    queryFn: () => productService.list(params),
    placeholderData: keepPreviousData,
  })
}
