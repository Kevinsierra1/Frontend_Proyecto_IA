import { useQuery } from '@tanstack/react-query'

import { customersService } from '@/modules/customers/services/customers.service'
import { customersKeys } from '@/modules/customers/services/customers.keys'

export function useCustomerRecentPurchases(id: string | undefined) {
  return useQuery({
    queryKey: customersKeys.purchases(id ?? ''),
    queryFn: () => customersService.getRecentPurchases(id ?? ''),
    enabled: Boolean(id),
  })
}

export function useCustomerFavoriteProducts(id: string | undefined) {
  return useQuery({
    queryKey: customersKeys.favoriteProducts(id ?? ''),
    queryFn: () => customersService.getFavoriteProducts(id ?? ''),
    enabled: Boolean(id),
  })
}

export function useCustomerInvoices(id: string | undefined) {
  return useQuery({
    queryKey: customersKeys.invoices(id ?? ''),
    queryFn: () => customersService.getInvoices(id ?? ''),
    enabled: Boolean(id),
  })
}

export function useCustomerReturns(id: string | undefined) {
  return useQuery({
    queryKey: customersKeys.returns(id ?? ''),
    queryFn: () => customersService.getReturns(id ?? ''),
    enabled: Boolean(id),
  })
}

export function useCustomerHistory(id: string | undefined) {
  return useQuery({
    queryKey: customersKeys.history(id ?? ''),
    queryFn: () => customersService.getHistory(id ?? ''),
    enabled: Boolean(id),
  })
}
