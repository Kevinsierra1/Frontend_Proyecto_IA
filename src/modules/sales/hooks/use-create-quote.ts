import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { quotesService } from '@/modules/sales/services/quotes.service'
import type { TQuoteFormValues } from '@/modules/sales/schemas/quote.schema'
import { notify } from '@/shared/utils/notify'

export function useCreateQuote() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (values: TQuoteFormValues) => quotesService.create(values),
    onSuccess: async (quote) => {
      await queryClient.invalidateQueries({ queryKey: ['quotes', 'list'] })
      notify.success('Cotización creada correctamente.')
      await navigate(`/sales/quotes/${quote.id}`)
    },
  })
}
