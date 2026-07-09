import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { salesService } from '@/modules/sales/services/sales.service'
import { salesKeys } from '@/modules/sales/services/sales.keys'
import { notify } from '@/shared/utils/notify'

export function useSuspendedSales() {
  return useQuery({
    queryKey: salesKeys.suspended,
    queryFn: () => salesService.listSuspendedSales(),
  })
}

export function useDeleteSuspendedSale() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => salesService.deleteSuspendedSale(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: salesKeys.suspended })
      notify.success('Venta suspendida eliminada.')
    },
  })
}
