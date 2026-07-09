import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { salesService } from '@/modules/sales/services/sales.service'
import { salesKeys } from '@/modules/sales/services/sales.keys'
import type { TSaleReturnFormValues } from '@/modules/sales/schemas/sale-return.schema'
import { notify } from '@/shared/utils/notify'

export function useSale(id: string | undefined) {
  return useQuery({
    queryKey: salesKeys.detail(id ?? ''),
    queryFn: () => salesService.getSaleById(id ?? ''),
    enabled: Boolean(id),
  })
}

export function useSaleHistory(id: string | undefined) {
  return useQuery({
    queryKey: salesKeys.history(id ?? ''),
    queryFn: () => salesService.getSaleHistory(id ?? ''),
    enabled: Boolean(id),
  })
}

export function useVoidSale() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => salesService.voidSale(id),
    onSuccess: async (_data, id) => {
      await queryClient.invalidateQueries({ queryKey: ['sales', 'list'] })
      await queryClient.invalidateQueries({ queryKey: salesKeys.detail(id) })
      notify.success('Venta anulada correctamente.')
    },
  })
}

export function useCreateSaleReturn() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: TSaleReturnFormValues) => salesService.createReturn(values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['sales'] })
      await queryClient.invalidateQueries({ queryKey: ['inventory'] })
      notify.success('Devolución registrada correctamente.')
    },
  })
}
