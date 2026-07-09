import { useMutation } from '@tanstack/react-query'

import { productService } from '@/modules/products/services/product.service'
import type { IProductFilters } from '@/modules/products/types/product.types'
import { downloadBlob } from '@/utils/download-blob'

export function useExportProducts() {
  return useMutation({
    mutationFn: (filters: IProductFilters) => productService.export(filters),
    onSuccess: (blob) => {
      downloadBlob(blob, `productos-${new Date().toISOString().slice(0, 10)}.xlsx`)
    },
  })
}
