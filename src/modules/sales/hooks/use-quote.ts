import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { quotesService } from '@/modules/sales/services/quotes.service'
import { quotesKeys } from '@/modules/sales/services/sales.keys'
import { notify } from '@/shared/utils/notify'

export function useQuote(id: string | undefined) {
  return useQuery({
    queryKey: quotesKeys.detail(id ?? ''),
    queryFn: () => quotesService.getById(id ?? ''),
    enabled: Boolean(id),
  })
}

export function useConvertQuoteToSale() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => quotesService.convertToSale(id),
    onSuccess: async (_data, id) => {
      await queryClient.invalidateQueries({ queryKey: ['quotes'] })
      await queryClient.invalidateQueries({ queryKey: quotesKeys.detail(id) })
      await queryClient.invalidateQueries({ queryKey: ['sales'] })
      notify.success('Cotización convertida en venta correctamente.')
    },
  })
}

export function useVoidQuote() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => quotesService.voidQuote(id),
    onSuccess: async (_data, id) => {
      await queryClient.invalidateQueries({ queryKey: ['quotes', 'list'] })
      await queryClient.invalidateQueries({ queryKey: quotesKeys.detail(id) })
      notify.success('Cotización anulada correctamente.')
    },
  })
}
