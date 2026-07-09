import { useQuery } from '@tanstack/react-query'

import { suppliersService } from '@/modules/suppliers/services/suppliers.service'
import { suppliersKeys } from '@/modules/suppliers/services/suppliers.keys'

export function useSupplierStats(id: string | undefined) {
  return useQuery({
    queryKey: suppliersKeys.stats(id ?? ''),
    queryFn: () => suppliersService.getStats(id ?? ''),
    enabled: Boolean(id),
  })
}

export function useSupplierPurchases(id: string | undefined) {
  return useQuery({
    queryKey: suppliersKeys.purchases(id ?? ''),
    queryFn: () => suppliersService.getPurchases(id ?? ''),
    enabled: Boolean(id),
  })
}

export function useSupplierSuppliedProducts(id: string | undefined) {
  return useQuery({
    queryKey: suppliersKeys.suppliedProducts(id ?? ''),
    queryFn: () => suppliersService.getSuppliedProducts(id ?? ''),
    enabled: Boolean(id),
  })
}

export function useSupplierHistory(id: string | undefined) {
  return useQuery({
    queryKey: suppliersKeys.history(id ?? ''),
    queryFn: () => suppliersService.getHistory(id ?? ''),
    enabled: Boolean(id),
  })
}
