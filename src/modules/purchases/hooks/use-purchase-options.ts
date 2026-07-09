import { useQuery } from '@tanstack/react-query'

import { purchasesService } from '@/modules/purchases/services/purchases.service'
import { purchasesKeys } from '@/modules/purchases/services/purchases.keys'

export function useSupplierOptions(search: string) {
  return useQuery({
    queryKey: purchasesKeys.supplierOptions(search),
    queryFn: () => purchasesService.searchSuppliers(search),
  })
}

export function usePurchaseProductOptions(search: string) {
  return useQuery({
    queryKey: purchasesKeys.productOptions(search),
    queryFn: () => purchasesService.searchProducts(search),
  })
}

export function useApprovedOrderOptions() {
  return useQuery({
    queryKey: purchasesKeys.approvedOrderOptions,
    queryFn: () => purchasesService.getApprovedOrderOptions(),
  })
}
